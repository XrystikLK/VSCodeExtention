import * as vscode from 'vscode';
import markdownItContainer from 'markdown-it-container';
import markdownItEmoji from 'markdown-it-emoji';

export function activate(context: vscode.ExtensionContext) {
	console.log('Markdown extension "helloworld" is now active!');

	const disposable = vscode.commands.registerCommand('helloworld.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from FancyExtention!');
	});

	context.subscriptions.push(disposable);

	return {
		extendMarkdownIt(md: any) {
			md.use(markdownItEmoji);

			md.use(markdownItContainer, 'alert', {
				validate: () => true,
				render: (tokens: any, idx: number) => {
					return tokens[idx].nesting === 1 ? '<div class="alert">' : '</div>';
				}
			});

			md.use(markdownItContainer, 'spoiler', {
				marker: '?',
				validate: () => true,
				render: (tokens: any, idx: number) => {
					const token = tokens[idx];

					if (token.nesting === 1) {
						const m = token.info.match(/spoiler\s+"(.+?)"/);
						const title = m ? m[1] : 'Spoiler';

						return `<div class="spoiler"><details><summary>${md.utils.escapeHtml(title)}</summary>`;
					}

					return '</details></div>';
				}
			});

			return md;
		}
	};
}

export function deactivate() {}
