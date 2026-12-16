---
title: Enums
description: Enum variants, payload extraction, tags, methods, Copy and Drop rules.
---

## Variants

An enum is a type like a struct. It takes generics, methods and `implement` blocks. Each variant is empty, holds a single value or an anonymous struct, and is public.

```zn
enum Value {
  nothing,
  number: i64,
  pair: {
    first: i32,
    second: i32,
  },
}

enum Outcome[T, E] {
  Ok: T,
  Err: E,
}

fn main() {
  const empty_value = Value.nothing;
  const lucky_number = Value.number(5);
  const point = Value.pair { .first = 5, .second = 6 };

  @println("{} {} {}", @enumTag(empty_value), lucky_number.number, point.pair.first);
}
```

Payload fields are public. An empty variant is used bare, while a payload variant takes a value. `Outcome` shows the generic form used by `Option` and `Result`.

## Short variants

When the expected type is an enum, write `.Variant` instead of `Type.Variant`. This works for empty variants, single-value payloads and struct payloads:

```zn
enum Status {
  active,
  idle,
  code: i32,
  point: {
    x: i32,
    y: i32,
  },
}

fn main() {
  const status: Status = .active;
  const idle: Status = .idle;
  const code: Status = .code(7);
  const point: Status = .point { .x = 1, .y = 2 };
  const many: [2]Status = { .active, .idle };
  const chosen: Status = if (true) .active else .idle;

  @println("{} {} {}", @enumTag(status), @enumTag(idle), @enumTag(many[0]));
  @println("{} {} {}", code.code, point.point.x, @enumTag(chosen));
}
```

The expected type comes from:

- `const` or `let` annotations, function arguments and `return`
- struct-init fields and array elements
- `if` and `switch` branches
- `Option.Some` and `Result.Ok` payloads
- `@as` and generic annotations such as `const opt: Option[i32] = .Some(1);`

`==` and `!=` accept the short form on either side for enums without payload, taking the type from the other operand:

```zn
enum Color {
  red,
  green,
  blue,
}

fn main() {
  const color: Color = .green;

  @println("{} {}", color == .green, .red != color);
}
```

Only enums without payload support `==` and `!=`. Compare payload enums through `switch` or `@enumTag`.

Without an expected enum type, or with a non-enum type, use the full `Color.green` form. `const color = .green;` fails with `zeen::typechecker::anonymous_enum_variant_needs_context`, which suggests annotating the type.

## Extraction

A payload reads through `value.variant`. A `Copy` payload copies out; any other payload moves out of an owned enum and consumes it:

```zn
enum Book {
  title: String,
}

fn main() {
  const book = Book.title(String.from("Zeen"));
  const title = book.title;

  @println("{}", title);
}
```

:::caution[Wrong variant in Release]
Reading a variant the value does not hold is a tag mismatch. Debug checks the tag and panics:

```text
*> thread "main" panicked:
enum tag mismatch: requested tag `1` but found `0`
```

Release skips the check and reads the wrong memory, so use `switch` when the variant is not known.
:::

`switch` is safe. It must cover every variant and works as a statement or expression. [Switch](/functions-closures/switch/) covers patterns, ranges and guards.

```zn
enum Value {
  nothing,
  number: i64,
  pair: {
    first: i32,
    second: i32,
  },
}

fn main() {
  const point = Value.pair { .first = 5, .second = 6 };

  switch (point) {
    .nothing => @println("empty"),
    .number(value) => @println("single: {}", value),
    .pair(coords) => @println("pair: {} {}", coords.first, coords.second),
  };
}
```

With `&`, an arm binds a `*Payload` pointer instead of moving the payload out:

```zn
enum Book {
  title: String,
}

fn main() {
  const book = Book.title(String.from("Zeen"));

  switch (book) {
    .title(&text) => @println("{}", text),
  };
}
```

`&_` discards a payload safely. Bare `_` tries to drop it and fails for payloads that need a drop:

```text
zeen::mir::discard_drop_payload

  × discarding a value that needs dropping with `_`
  help: `_` moves the payload out and frees the container; bind it by reference instead: `&_`
```

## Tag

`@enumTag` returns the runtime tag as `u8`:

```zn
enum Value {
  nothing,
  number: i64,
}

fn main() {
  @println("{}", @enumTag(Value.nothing));
}
```

`@variantCount(T)` returns the variant count, and `@variantNames(T)` returns their names as `[N][]const char`. An empty-only enum is `Copy`, implements `Display`, `Debug` and `==`, and prints its variant name. A payload enum cannot use `==` (`zeen::typecheck::enum_not_comparable`) and needs `switch` or `@enumTag`.

## Methods

Enums use the same `self` receivers as structs. Methods can live in the body or in an `implement` block:

```zn
enum Counter {
  zero,
  count: i32,
}

implement Counter {
  pub fn value(*const self) i32 {
    return switch (*self) {
      .zero => 0,
      .count(count) => count,
    };
  }
}

fn main() {
  const current = Counter.count(41);

  @println("{}", current.value());
}
```

`Self` is the enum type. A generic enum gets an `implement` with its generics, and methods can return `Self` or the concrete enum type:

```zn
enum Maybe[T] {
  None,
  Some: T,
}

implement[T] Maybe[T] {
  pub fn some(value: T) Self {
    return Self.Some(value);
  }

  pub fn empty() Maybe[T] {
    return Maybe.None;
  }

  pub fn or_default(*const self, fallback: T) T
    where T: Copy
  {
    return switch (*self) {
      .None => fallback,
      .Some(value) => value,
    };
  }
}

fn main() {
  const some = Maybe.some(7);
  const none: Maybe[i32] = Maybe.empty();

  @println("{} {}", some.or_default(0), none.or_default(0));
}
```

Interfaces apply to enums the same way:

```zn
interface Describe {
  pub fn describe(*const self) []const char;
}

enum Shape {
  circle,
  square,
}

implement Describe : Shape {
  fn describe(*const self) []const char {
    return "shape";
  }
}

fn main() {
  const shape = Shape.circle;

  @println("{}", shape.describe());
}
```

## Copy and Drop

An enum is `Copy` when every payload is. `implement Copy : Foo {}` forces it on an enum with a move-only payload, so use it only when copying is safe:

```zn
enum Book {
  title: String,
}

fn main() {
  const a = Book.title(String.from("x"));
  const b = a;

  @println("{}", b.title);
}
```

Here `a` is moved into `b`. Reading `a` after the move reports `zeen::dataflow::use_after_move`.

An enum needs a drop when any payload needs one, unless `Drop` is implemented explicitly:

```zn
enum Book {
  title: String,
}

implement Drop : Book {
  fn drop(self) {
    @println("dropping");
  }
}

fn main() {
  const book = Book.title(String.from("x"));

  switch (book) {
    .title(&text) => @println("{}", text),
  };
}
```

Without an explicit `Drop`, the compiler drops the live payload by tag. An empty-only enum stores just the `u8` tag. A type with an explicit `Drop` cannot give a payload away by value (that reports `zeen::typecheck::enum_extract_from_drop`), so borrow with `&` instead.
