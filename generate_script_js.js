const fs = require('fs');
let code = fs.readFileSync('script.js', 'utf-8');

// I will do this in JS to ensure clean replacement.

// Replace line 2 "const data = window.portfolioData;" with language state
code = code.replace("const data = window.portfolioData;", `let currentLang = 'pt';\n    let currentFilter = 'all';\n\n    function updateContent() {\n        const data = window.portfolioData[currentLang];\n        const ui = window.uiTranslations[currentLang];\n\n        // Update static UI translations\n        document.querySelectorAll('[data-i18n]').forEach(el => {\n            const key = el.getAttribute('data-i18n');\n            if (ui[key]) el.textContent = ui[key];\n        });\n`);

// Hero is okay (lines 4-10 need to reference data properly, which it already does if wrapped)

// About Content replacement
code = code.replace(/const aboutContent = document\.getElementById\('about-content'\);\s*if \(aboutContent\) \{\s*aboutContent\.innerHTML = `[\s\S]*?`;\s*\}/, `const aboutContent = document.getElementById('about-content');\n        if (aboutContent) {\n            aboutContent.innerHTML = \`\n                <p>\${data.personal.intro}</p>\n                <p class="mt-sm">\${window.uiTranslations[currentLang].heroDesc}</p>\n            \`;\n        }`);

// Wrap the rest of the dynamic renders in the function.
// Since renderProjects needs data, we should keep renderProjects inside updateContent OR pass data to it.
// Wait, doing this via regex might be messy. Let's just write the whole script.js cleanly.
