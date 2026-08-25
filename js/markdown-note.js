(() => {
  const container = document.querySelector("[data-markdown-source]");
  if (!container) return;

  const escapeHtml = value => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const inline = value => escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/!\[\[([^\]]+)\]\]/g, "<span class=\"markdown-image-reference\">![[ $1 ]]</span>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "<a href=\"$2\">$1</a>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

  const render = markdown => {
    const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
    const output = [];
    let paragraph = [];
    let code = [];
    let codeLanguage = "";
    const flushParagraph = () => {
      if (!paragraph.length) return;
      output.push(`<p>${paragraph.map(inline).join("<br>")}</p>`);
      paragraph = [];
    };
    const flushCode = () => {
      output.push(`<pre data-language=\"${escapeHtml(codeLanguage)}\"><code>${escapeHtml(code.join("\n"))}</code></pre>`);
      code = [];
      codeLanguage = "";
    };

    for (const line of lines) {
      const fence = line.match(/^```(.*)$/);
      if (codeLanguage !== "") {
        if (fence) flushCode(); else code.push(line);
        continue;
      }
      if (fence) { flushParagraph(); codeLanguage = fence[1].trim() || "plain"; continue; }
      const heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) { flushParagraph(); const level = heading[1].length; output.push(`<h${level}>${inline(heading[2])}</h${level}>`); continue; }
      if (/^---\s*$/.test(line)) { flushParagraph(); output.push("<hr>"); continue; }
      if (!line.trim()) { flushParagraph(); continue; }
      paragraph.push(line);
    }
    if (codeLanguage !== "") flushCode();
    flushParagraph();
    return output.join("\n");
  };

  fetch(container.dataset.markdownSource, { cache: "no-cache" })
    .then(response => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.text(); })
    .then(markdown => { container.innerHTML = render(markdown); })
    .catch(() => { container.innerHTML = "<p class=\"note-placeholder\">The installation note could not be loaded. Please refresh and try again.</p>"; });
})();
