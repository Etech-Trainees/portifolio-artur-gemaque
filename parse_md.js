const fs = require('fs');
let code = fs.readFileSync('script.js', 'utf8');

// Simple Markdown parser
const parserFn = `
    function parseMarkdown(text) {
        if (!text) return '';
        let html = text;
        // Bold
        html = html.replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>');
        // Italic
        html = html.replace(/\\*(.*?)\\*/g, '<em>$1</em>');
        // Links
        html = html.replace(/\\[(.*?)\\]\\((.*?)\\)/g, '<a href="$2" target="_blank" style="color: var(--accent-red); text-decoration: underline;">$1</a>');
        // Paragraphs / Newlines
        html = html.replace(/\\n\\n/g, '</p><p>');
        html = '<p>' + html + '</p>';
        return html;
    }
`;

// Insert the parser function at the top level
code = code.replace(/document\.addEventListener\('DOMContentLoaded', \(\) => \{/, document.addEventListener('DOMContentLoaded', () => {\n` + parserFn);

// Update modal content to use parseMarkdown
code = code.replace(/document\.getElementById\('modal-project-desc'\)\.innerHTML = \(project\.modalData && project\.modalData\.fullText\) \|\| '';/, `document.getElementById('modal-project-desc').innerHTML = parseMarkdown((project.modalData && project.modalData.fullText) || '');`);

// Fix card rendering order (Imagem, Nome, Texto, Tags)
code = code.replace(/<div class="project-content">\\s*<h3 class="project-title">\\$\\{project\\.title\\} <span class="project-arrow">↗<\\/span><\\/h3>\\s*<p class="project-desc">\\$\\{project\\.description\\}<\\/p>\\s*<\\/div>\\s*<div class="project-thumbnail">\\s*<img src="\\$\\{project\\.thumbnail \\|\\| 'assets\\/placeholder\\.png'\\}" alt="\\$\\{project\\.title\\}">\\s*<\\/div>/, `<div class="project-thumbnail">
                        <img src="\${project.thumbnail || 'assets/placeholder.png'}" alt="\${project.title}">
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">\${project.title} <span class="project-arrow">↗</span></h3>
                        <p class="project-desc">\${project.description}</p>
                    </div>`);

fs.writeFileSync('script.js', code);
console.log("script.js updated!");
