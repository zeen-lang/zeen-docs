---
title: Builtin Macros
description: Compiler macros for casts, sizes, memory, printing, panics and enums.
---

A macro is written `@name(...)` and handled by the compiler itself. It is not a function: no import provides it, it cannot be redefined, and its arguments are checked with rules that a function signature cannot express. `@as` reads a type as its first argument, `@sizeof` accepts a type or a value and `@panic` takes a format string, which is why these live outside the ordinary call syntax.

## Values and types

`@as(T, value)` converts a value to another type. Numeric casts truncate to the target width, so `@as(u8, 300)` is `44`:

```zn
fn main() {
  const byte: u8 = @as(u8, 300);
  const wide: i64 = @as(i64, byte);

  @println("{} {}", byte, wide);
}
```

Pointers and function values cast between each other through `@as`. Enum casts follow the rules on [Enums](/functions-closures/enums/): an integer becomes an empty enum value, while a variant that carries a payload cannot be built that way.

`@sizeof(T)` and `@alignof(T)` give the size and alignment of a type. Both return `usize` at runtime and `comptime_int` in comptime:

```zn
struct Point {
  pub x: i32,
  pub y: f64,
}

fn main() {
  @println("{} {}", @sizeof(Point), @alignof(Point));
}
```

`@typename(T)` returns the type name as a `[]const char`:

```zn
fn main() {
  @println("{} {}", @typename(i32), @typename(f64));
}
```

`@typename(typeof value)` is the usual way to ask what the compiler inferred for a binding.

`@uninit()` produces an uninitialized value of the expected type. Fill every field before reading, since a read of a field that was never written is undefined behavior:

```zn
struct Pair {
  pub a: i32,
  pub b: i32,
}

fn make() Pair {
  let pair: Pair = @uninit();

  pair.a = 1;
  pair.b = 2;

  return pair;
}

fn main() {
  const pair = make();

  @println("{} {}", pair.a, pair.b);
}
```

The expected type comes from the annotation, so `@uninit()` needs one. It exists for cases a literal cannot express, such as a large array filled field by field.

## Memory

`@memset(dest, byte)` fills a byte buffer, and `@memcpy(dest, src)` copies bytes into it. Both return `void` and are written as statements:

```zn
fn fill(dest: []u8, byte: u8) {
  @memset(dest, byte);
}

fn copy(dest: []u8, src: []const u8) {
  @memcpy(dest, src);
}

fn main() {
  let buf: [8]u8 = {1, 2, 3, 4, 5, 6, 7, 8};
  @memset(&buf, 0);
  @println("{:?}", buf);

  let src: [4]u8 = {9, 8, 7, 6};
  let dst: [4]u8 = {0; 4};
  @memcpy(&dst, &src);
  @println("{:?}", dst);

  @memset(buf[2..5], 1);
  @println("{:?}", buf);

  copy(buf[0..4], dst[..]);
  @println("{:?}", buf);
}
```

```text
{0, 0, 0, 0, 0, 0, 0, 0}
{9, 8, 7, 6}
{0, 0, 1, 1, 1, 0, 0, 0}
{9, 8, 7, 6, 1, 0, 0, 0}
```

| Macro | Destination | Source |
|---|---|---|
| `@memset(dest, byte)` | `[]u8`, `*[N]u8`, `[]char`, `*[N]char` | `u8` |
| `@memcpy(dest, src)` | Same as `@memset` | `[]u8`, `[]const u8`, `*[N]u8`, `[]char`, `[]const char`, `*[N]char` |

`u8` and `char` are one byte each, so strings copy without casts. Other element types and a `[]const` destination are reported with `zeen::typechecker::invalid_memory_operand`.

A destination bound with `const` cannot be written: `&` on a `const` binding gives `*const T`, so `@memset(&a, 0)` needs `let a`.

A fixed destination such as `*[N]u8` knows its length, and two different lengths are a compile error. With a slice the length is checked in Debug, and a mismatch panics with `attempt to copy between buffers of different lengths`. Release skips the check and copies the destination length.

`@memcpy` is `memcpy`, not `memmove`. Overlapping buffers such as `@memcpy(buf[1..5], buf[0..4])` are undefined behavior, and a manual loop or a temporary buffer is needed for a shift inside one buffer.

## Printing

| Macro | Returns | Behavior |
|---|---|---|
| `@print(fmt, ...)` | `void` | writes to stdout |
| `@println(fmt, ...)` | `void` | writes to stdout with a newline |
| `@format(fmt, ...)` | `String` | builds a heap string |
| `@dbg(expr)` | the value of `expr` | prints `[file:line]> \`expr\` = value` in Debug builds |

The format string has to be a literal, because the specifiers are checked at compile time. `@dbg` prints nothing in Release and returns the value unchanged. [Printing and Formatting](/language-basics/printing-formatting/) covers the specifiers and the `Display` and `Debug` interfaces.

## Panics

`@panic(fmt, ...)` stops the program with a message and has the `never` type. The message takes the same literal format string as `@println`:

```zn
fn check(value: i32) i32 {
  if (value < 0) {
    @panic("negative value: {}", value);
  }

  return value;
}

fn main() {
  @println("{}", check(5));
}
```

`@unreachable()` reports `entered unreachable code` and `@todo()` reports `not implemented yet`. Both have the `never` type, so they fit in a branch that would otherwise need to return a value.

## Enums

`@enumTag(expr)` returns the runtime tag as `u8`. `@variantNames(T)` returns `[N][]const char` and `@variantCount(T)` returns the number of variants as `comptime_int`:

```zn
enum Color {
  red,
  green,
  blue,
}

fn main() {
  @println("{} {}", @enumTag(Color.green), @variantCount(Color));
  @println("{:?}", @variantNames(Color));
}
```

```text
1 3
{"red", "green", "blue"}
```

`@variantNames` and `@variantCount` work on enums with payloads as well as empty ones. [Enums](/functions-closures/enums/) covers the tag representation.

## Compile-time macros

A second group runs only inside comptime code and produces types, expressions or declarations: `@zeen_type`, `@zeen_expr`, `@zeen_decl`, `@emit`, `@fresh_name`, and the reflection macros `@fields`, `@variants`, `@typeInfo`, `@hasField` and `@fieldType`. Outside comptime they report `zeen::typechecker::unknown_macro`. [Compile Time Engine](/ownership-types/compile-time-engine/) covers them with the interpreter that runs them.
