
document.querySelectorAll('.spoiler details').forEach((details) => {
  details.addEventListener('toggle', () => {
    if (details.open) {
      details.style.animation = 'fadeIn 0.5s';
    }
  });
});

const mermaidBlocks = document.querySelectorAll('pre code.language-mermaid, pre code.lang-mermaid');
mermaidBlocks.forEach((code) => {
  const container = document.createElement('div');
  container.className = 'mermaid';
  container.textContent = code.textContent || '';
  code.parentElement?.replaceWith(container);
});


const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';

script.onload = () => {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: document.body.classList.contains('vscode-dark') ? 'dark' : 'default',
  });

  mermaid
    .run({ nodes: document.querySelectorAll('.mermaid') });
};
document.head.appendChild(script);
