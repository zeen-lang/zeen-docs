---
title: Constant Literals
description: Literals for integers, floats, booleans, chars, bytes, strings and arrays.
---

A literal writes compile time data straight into the source. Zeen has integer, float, boolean, char, byte char, string, raw string and array literals. The examples print their results with `@println`, a compiler macro covered in [Builtin Macros](/language-basics/macros-builtin/).

## Integer literals

Four bases are supported, and `_` groups digits:

```zn
fn main() {
  @println("{}", 1000);
  @println("{}", 1_000);
  @println("{}", 0b111110100);
  @println("{}", 0x3E8);
  @println("{}", 0o1750);
}
```

All five lines hold `1000`. An integer literal defaults to `i32`. The context sets the real type, and the value has to fit it:

```zn
fn main() {
  const small: i32 = 123;
  const large: i64 = 9223372036854775807;

  @println("{} {}", small, large);
}
```

A value that does not fit the target type is rejected instead of truncated:

```zn
fn main() {
  const too_big: i32 = 9223372036854775807;
}
```

```text
zeen::typechecker::int_literal_out_of_range

  × integer literal `9223372036854775807` does not fit into `i32`
```

A literal that does not parse into `i64` at all fails earlier, in the parser.

## Float literals

Floats default to `f64`:

```zn
fn main() {
  const plain: f64 = 1.0;
  const short: f64 = 1.;
  const precise: f64 = 3.1415926535897932384626;

  @println("{} {} {}", plain, short, precise);
}
```

## Boolean literals

`true` and `false` have the `bool` type:

```zn
fn main() {
  const ready: bool = true;
  const done: bool = false;

  @println("{} {}", ready, done);
}
```

## Escapes

Strings, chars and byte chars accept escape sequences. Besides `\n`, `\t`, `\r`, `\0`, `\\`, `\'` and `\"`, literals take control sequences and two hexadecimal forms:

| Escape | Value | String | `char` | `b''` |
|---|---|---|---|---|
| `\e` | ESC, 0x1B | yes | yes | yes |
| `\a` | bell, 0x07 | yes | yes | yes |
| `\b` | backspace, 0x08 | yes | yes | yes |
| `\f` | form feed, 0x0C | yes | yes | yes |
| `\v` | vertical tab, 0x0B | yes | yes | yes |
| `\xNN` | byte from two hex digits | 0x00..0x7F | 0x00..0x7F | 0x00..0xFF |
| `\u{...}` | Unicode scalar, UTF-8 in a string | 0..0x10FFFF | ASCII | ASCII |

`\x` needs exactly two hex digits, in either case. `\u{...}` takes one to six hex digits up to 0x10FFFF, and surrogates from D800 to DFFF are rejected.

A string stores UTF-8, so `\xNN` stops at 0x7F there. Use `\u{...}` for a higher code point. A char is ASCII, while a byte char accepts `\xNN` across the whole `u8` range. The form without braces, `\u0041`, is rejected, and the compiler suggests `\u{41}`.

```zn
fn main() {
  @println("\e[1mbold\e[0m");

  const face = "\u{1F600}";
  const esc: char = '\e';
  const high: u8 = b'\xFF';

  @println("{} {:?} {:?}", face, esc, high);
}
```

Octal `\NNN`, `\uNNNN`, `\UNNNNNNNN`, `\?`, `\N{name}` and `\s` are not supported.

## Chars

A char is one byte written between single quotes. Escape sequences such as `\n` and `\t` work. Only ASCII fits, since `char` stores a single byte:

```zn
fn main() {
  const letter: char = 'a';
  const digit: char = '7';

  @println("{:?} {:?}", letter, digit);
}
```

`{:?}` is the debug format specifier, which prints a char together with its quotes. [Printing and Formatting](/language-basics/printing-formatting/) lists the rest of the specifiers.

A non-ASCII char literal is rejected, since one byte cannot hold it. Use `Rune` from `core.unicode` for code points.

## Byte chars

A byte char has the `u8` type and uses the same escapes with a `b` prefix:

```zn
fn main() {
  const letter: u8 = b'a';
  const terminator: u8 = b'\0';
  const high: u8 = b'\xFF';

  @println("{} {} {}", letter, terminator, high);
}
```

## Strings

A string literal sits between double quotes and ends with a null byte in memory. Its type is `[N + 1]char`, which coerces to `[]const char` wherever a slice is expected:

```zn
fn main() {
  const slice: []const char = "Hello, World!";
  const array: [5]char = "Zeen";

  @println("{} {}", slice, array);
}
```

Both forms print as text. A string may hold UTF-8 bytes, and the count in `[N + 1]char` is a byte count.

## Raw strings

A raw string starts with `r#"` and ends with `"#`. Nothing between the markers is escaped, so quotes and backslashes appear as written:

```zn
fn main() {
  @println("{}", r#"a "quoted" path C:\temp"#);
}
```

## Arrays

An array literal puts its elements between braces, and the type is `[N]T`:

```zn
fn main() {
  const numbers = {1, 2, 3, 4};

  @println("{:?}", numbers);
}
```

The repeat form fills `N` copies of one value, where `N` is comptime known:

```zn
fn main() {
  const zeroed: [1024]i32 = {0; 1024};

  @println("{} {}", zeroed.len, zeroed[0]);
}
```

Arrays always hold at least one element; `[0]T` is rejected. [Arrays, Slices and Ranges](/language-basics/arrays-slices-ranges/) covers indexing, slicing and the brace rule that decides between an array and a block.
