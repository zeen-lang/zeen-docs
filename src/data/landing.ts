export const comptimeExample = `comptime fn pair_of(
  struct_name: comptime_str,
  a: zeen_type,
  b: zeen_type,
) zeen_decl {
  @zeen_decl(
    struct $(struct_name) {
      pub a: $(a),
      pub b: $(b),
    }
  )
}

comptime {
  @emit(pair_of("NumsPair", i32, f32));
}

fn main() {
  const pair = NumsPair { .a = 1, .b = 1.0 };
  @println("{} {}", pair.a, pair.b);
}`;

export const moveExample = `use std.string;

fn main() {
  const lang = String.from("Zeen");
  const new_owner = lang;

  @println("{}", lang);
}`;

export const nameExamples = {
	zeen: `use std.io;
use std.string;

fn main() {
  @print("Your name: ");

  let name = String.new();

  if (Stdin.read_line(&name)) {
    @println("Hello, {}!", name.trim());
  }
}`,
	rust: `use std::io::{self, Write};

fn main() {
    print!("Your name: ");
    io::stdout().flush().unwrap();

    let mut name = String::new();
    io::stdin()
        .read_line(&mut name)
        .unwrap();

    println!("Hello, {}!", name.trim());
}`,
	zig: `const std = @import("std");
const Init = std.process.Init;
const print = std.debug.print;

pub fn main(init: Init) !void {
    print("Your name: ", .{});

    const io = init.io;
    var buf: [256]u8 = undefined;
    var stdin = std.Io.File.stdin()
        .reader(io, &buf);
    const line = try stdin.interface
        .takeDelimiterExclusive('\\n');

    print("Hello, {s}!\\n", .{
        std.mem.trim(u8, line, " \\r\\n"),
    });
}`,
};

export const arrayPointerExample = `fn main() {
  let arr: [4]i32 = {1, 2, 3, 4};
  let ptr: *i32 = &arr[0];

  *ptr = 123;
  *(ptr + 1) = 123;
  *(ptr + 2) = 123;
  *(ptr + 3) = 123;

  @println("{:?}", arr);
}`;

export const allocatorExample = `use std.alloc;

fn main() {
  const ptr: *i32 = Allocator.alloc(@sizeof(i32));
  *ptr = 2 + 2 * 2;

  @println("{}", *ptr);

  Allocator.dealloc(ptr);
}`;
