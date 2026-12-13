import { createHighlighter, type Highlighter, type ThemedToken } from 'shiki';

import zeenGrammar from '../assets/zeen.tmLanguage.json';
import { zeenCodeTheme, zeenCodeThemeName } from './codeTheme';

export interface ZeenToken {
	content: string;
	style: string;
}

export type ZeenLine = ZeenToken[];

let highlighterPromise: Promise<Highlighter> | undefined;

const getHighlighter = () => {
	highlighterPromise ??= createHighlighter({
		themes: [zeenCodeTheme],
		langs: [zeenGrammar, 'rust', 'zig'],
	});
	return highlighterPromise;
};

const toLines = (tokens: ThemedToken[][]): ZeenLine[] =>
	tokens.map((line) =>
		line.map((token) => ({
			content: token.content,
			style: [
				token.color ? `color:${token.color}` : '',
				token.fontStyle && token.fontStyle & 1 ? 'font-style:italic' : '',
			]
				.filter(Boolean)
				.join(';'),
		})),
	);

export const highlightZeen = async (code: string): Promise<ZeenLine[]> => {
	const highlighter = await getHighlighter();
	const { tokens } = highlighter.codeToTokens(code, { lang: 'zeen', theme: zeenCodeThemeName });

	return toLines(tokens);
};

export const highlightCode = async (code: string, lang: 'rust' | 'zig'): Promise<ZeenLine[]> => {
	const highlighter = await getHighlighter();
	const { tokens } = highlighter.codeToTokens(code, { lang, theme: zeenCodeThemeName });

	return toLines(tokens);
};
