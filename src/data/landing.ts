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
