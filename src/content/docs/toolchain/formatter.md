---
title: Formatter
description: Format Zeen source files with zeen-fmt.
---

`zeen-fmt` formats `.zn` files to the [Style Guide](/toolchain/style-guide/).

```bash
zeen-fmt src/
zeen-fmt --check src/
zeen-fmt --emit stdout src/main.zn
```

| Argument | Description |
|---|---|
| `<PATH>...` | Files or directories to format, directories recursively |
| `--check` | Report files that need formatting and print a diff |
| `--emit <files\|stdout>` | Write files in place (default) or print formatted sources |
| `--no-color` | Disable colored diff output |
| `-h, --help` | Print usage |
| `-V, --version` | Print the version |
