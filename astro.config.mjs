// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';

import zeenGrammarFile from './src/assets/zeen.tmLanguage.json';
import { zeenCodeTheme } from './src/lib/codeTheme.ts';

const zeenLanguage = zeenGrammarFile;

// https://astro.build/config
export default defineConfig({
	site: 'https://zeen-lang.tech',
	adapter: vercel({
		webAnalytics: {
			enabled: true,
		},
	}),
	integrations: [
		starlight({
			// branding
			title: 'Zeen',
			description: 'Zeen is a modern systems programming language focused on performance, safety and simplicity',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/zeen-lang/zeen' }],
			logo: {
				light: './public/Zeen.png',
				dark: './public/Zeen.png',
			},

			// code highlight
			expressiveCode: {
				themes: [zeenCodeTheme],
				shiki: {
					langs: [zeenLanguage]
				},
			},

			// custom styles
			customCss: [
				'./src/styles/custom.css',
				'./src/styles/landing.css',
				'./src/styles/docs.css',
			],
			components: {
				Hero: './src/components/Hero.astro',
				Footer: './src/components/Footer.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				Head: './src/components/Head.astro',
			},

			// sidebar
			sidebar: [
				// Getting Started
				{
					label: 'Getting Started',
					items: [
						{ label: 'Introduction', slug: 'getting-started/introduction' },
						{ label: 'Installation', slug: 'getting-started/installation' },
						{ label: 'Examples', slug: 'getting-started/examples' },
						{ label: 'Compiler Errors', slug: 'getting-started/compiler-errors' },
					],
				},

				// Toolchain
				{
					label: 'Toolchain',
					items: [
						{ label: 'Compiler', slug: 'toolchain/compiler' },
						{ label: 'Editors Plugins', slug: 'toolchain/editors-plugins' },
						{ label: 'Package Manager', slug: 'toolchain/package-manager' },
						{ label: 'Formatter', slug: 'toolchain/formatter' },
						{ label: 'Style Guide', slug: 'toolchain/style-guide' },
						{ label: 'Linking', slug: 'toolchain/linking' },
					],
				},

				// Language Basics
				{
					label: 'Language Basics',
					items: [
						{ label: 'Modules', slug: 'language-basics/zeen-modules' },
						{ label: 'Imports and Visibility', slug: 'language-basics/imports-and-visibility' },
						{ label: 'Basic Types', slug: 'language-basics/basic-types' },
						{ label: 'Constant Literals', slug: 'language-basics/constant-literals' },
						{ label: 'Variables and Bindings', slug: 'language-basics/variables-and-bindings' },
						{ label: 'Operators', slug: 'language-basics/operators' },
						{ label: 'Constructs', slug: 'language-basics/constructs' },
						{ label: 'Arrays, Slices and Ranges', slug: 'language-basics/arrays-slices-ranges' },
						{ label: 'Pointers', slug: 'language-basics/pointers' },
						{ label: 'Builtin Macros', slug: 'language-basics/macros-builtin' },
						{ label: 'Printing and Formatting', slug: 'language-basics/printing-formatting' },
						{ label: 'Conditional Compilation', slug: 'language-basics/conditional-compilation' },
					],
				},

				// Functions & Closures
				{
					label: 'Functions & Closures',
					items: [
						{ label: 'Functions', slug: 'functions-closures/functions' },
						{ label: 'Closures', slug: 'functions-closures/closures' },
						{ label: 'Structures and Methods', slug: 'functions-closures/structures-and-methods' },
						{ label: 'Interfaces', slug: 'functions-closures/interfaces' },
						{ label: 'Enums', slug: 'functions-closures/enums' },
						{ label: 'Switch', slug: 'functions-closures/switch' },
						{ label: 'Type Aliases', slug: 'functions-closures/type-aliases' },
						{ label: 'Extern', slug: 'functions-closures/extern' },
						{ label: 'Builtin Blocks', slug: 'functions-closures/implement-builtin' },
					],
				},

				// Ownership & Types
				{
					label: 'Ownership & Types',
					items: [
						{ label: 'Stack and Heap', slug: 'ownership-types/stack-and-heap' },
						{ label: 'Move Semantics', slug: 'ownership-types/move-semantics' },
						{ label: 'Generic Types', slug: 'ownership-types/generic-types' },
						{ label: 'Const Generics', slug: 'ownership-types/const-generics' },
						{ label: 'Iterators', slug: 'ownership-types/iterators' },
						{ label: 'Compiler Interfaces', slug: 'ownership-types/compiler-interfaces' },
						{ label: 'Compile Time Engine', slug: 'ownership-types/compile-time-engine' },
					],
				},

				// Library
				{
					label: 'Library',
					collapsed: true,
					items: [
						{
							label: 'core',
							collapsed: true,
							items: [
								{ label: 'io', slug: 'library/core/io' },
								{ label: 'iter', slug: 'library/core/iter' },
								{ label: 'ops', slug: 'library/core/ops' },
								{ label: 'option', slug: 'library/core/option' },
								{ label: 'reflection', slug: 'library/core/reflection' },
								{ label: 'result', slug: 'library/core/result' },
								{ label: 'slice', slug: 'library/core/slice' },
								{ label: 'unicode', slug: 'library/core/unicode' },
							],
						},
						{
							label: 'std',
							collapsed: true,
							items: [
								{
									label: 'c/',
									collapsed: true,
									items: [
										{ label: 'Overview', slug: 'library/std/c/overview' },
										{ label: 'Libc', slug: 'library/std/c/libc' },
										{ label: 'Posix', slug: 'library/std/c/posix' },
										{ label: 'Windows', slug: 'library/std/c/windows' },
									],
								},
								{
									label: 'collections/',
									collapsed: true,
									items: [
										{ label: 'list', slug: 'library/std/collections/list' },
										{ label: 'map', slug: 'library/std/collections/map' },
										{ label: 'set', slug: 'library/std/collections/set' },
										{ label: 'btree', slug: 'library/std/collections/btree' },
										{ label: 'bitset', slug: 'library/std/collections/bitset' },
										{ label: 'deque', slug: 'library/std/collections/deque' },
										{ label: 'heap', slug: 'library/std/collections/heap' },
									],
								},
								{
									label: 'compress/',
									collapsed: true,
									items: [
										{ label: 'deflate', slug: 'library/std/compress/deflate' },
										{ label: 'gzip', slug: 'library/std/compress/gzip' },
										{ label: 'zlib', slug: 'library/std/compress/zlib' },
									],
								},
								{
									label: 'crypto/',
									collapsed: true,
									items: [
										{ label: 'aead', slug: 'library/std/crypto/aead' },
										{ label: 'aes', slug: 'library/std/crypto/aes' },
										{ label: 'blake2', slug: 'library/std/crypto/blake2' },
										{ label: 'blake3', slug: 'library/std/crypto/blake3' },
										{ label: 'hash', slug: 'library/std/crypto/hash' },
										{ label: 'hmac', slug: 'library/std/crypto/hmac' },
										{ label: 'kdf', slug: 'library/std/crypto/kdf' },
										{ label: 'md5', slug: 'library/std/crypto/md5' },
										{ label: 'poly1305', slug: 'library/std/crypto/poly1305' },
										{ label: 'random', slug: 'library/std/crypto/random' },
										{ label: 'sha1', slug: 'library/std/crypto/sha1' },
										{ label: 'sha256', slug: 'library/std/crypto/sha256' },
										{ label: 'sha3', slug: 'library/std/crypto/sha3' },
										{ label: 'sha512', slug: 'library/std/crypto/sha512' },
										{ label: 'stream', slug: 'library/std/crypto/stream' },
										{ label: 'util', slug: 'library/std/crypto/util' },
									],
								},
								{
									label: 'encoding/',
									collapsed: true,
									items: [
										{ label: 'base64', slug: 'library/std/encoding/base64' },
										{ label: 'csv', slug: 'library/std/encoding/csv' },
										{ label: 'hex', slug: 'library/std/encoding/hex' },
										{ label: 'pem', slug: 'library/std/encoding/pem' },
										{ label: 'percent', slug: 'library/std/encoding/percent' },
										{ label: 'varint', slug: 'library/std/encoding/varint' },
									],
								},
								{
									label: 'primitives/',
									collapsed: true,
									items: [
										{ label: 'array', slug: 'library/std/primitives/array' },
										{ label: 'str', slug: 'library/std/primitives/str' },
										{ label: 'slice', slug: 'library/std/primitives/slice' },
										{ label: 'i8', slug: 'library/std/primitives/i8' },
										{ label: 'i16', slug: 'library/std/primitives/i16' },
										{ label: 'i32', slug: 'library/std/primitives/i32' },
										{ label: 'i64', slug: 'library/std/primitives/i64' },
										{ label: 'isize', slug: 'library/std/primitives/isize' },
										{ label: 'u8', slug: 'library/std/primitives/u8' },
										{ label: 'u16', slug: 'library/std/primitives/u16' },
										{ label: 'u32', slug: 'library/std/primitives/u32' },
										{ label: 'u64', slug: 'library/std/primitives/u64' },
										{ label: 'usize', slug: 'library/std/primitives/usize' },
										{ label: 'f32', slug: 'library/std/primitives/f32' },
										{ label: 'f64', slug: 'library/std/primitives/f64' },
										{ label: 'char', slug: 'library/std/primitives/char' },
										{ label: 'bool', slug: 'library/std/primitives/bool' },
									],
								},
								{ label: 'alloc', slug: 'library/std/alloc' },
								{ label: 'cell', slug: 'library/std/cell' },
								{ label: 'dynlib', slug: 'library/std/dynlib' },
								{ label: 'env', slug: 'library/std/env' },
								{ label: 'ffi', slug: 'library/std/ffi' },
								{ label: 'fmt', slug: 'library/std/fmt' },
								{ label: 'fn', slug: 'library/std/fn' },
								{ label: 'fs', slug: 'library/std/fs' },
								{ label: 'hash', slug: 'library/std/hash' },
								{ label: 'http', slug: 'library/std/http' },
								{ label: 'io', slug: 'library/std/io' },
								{ label: 'json', slug: 'library/std/json' },
								{ label: 'log', slug: 'library/std/log' },
								{ label: 'math', slug: 'library/std/math' },
								{ label: 'net', slug: 'library/std/net' },
								{ label: 'path', slug: 'library/std/path' },
								{ label: 'process', slug: 'library/std/process' },
								{ label: 'ptr', slug: 'library/std/ptr' },
								{ label: 'rand', slug: 'library/std/rand' },
								{ label: 'string', slug: 'library/std/string' },
								{ label: 'sync', slug: 'library/std/sync' },
								{ label: 'terminal', slug: 'library/std/terminal' },
								{ label: 'testing', slug: 'library/std/testing' },
								{ label: 'thread', slug: 'library/std/thread' },
								{ label: 'time', slug: 'library/std/time' },
								{ label: 'url', slug: 'library/std/url' },
								{ label: 'uuid', slug: 'library/std/uuid' },
							],
						},
					],
				},

				{ label: 'Diagnostics', link: '/diagnostics/' },
				{ label: 'Changelog', link: '/changelog/' },
			],
		}),
	],
});
