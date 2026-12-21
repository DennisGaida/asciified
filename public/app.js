(() => {
  const input = document.getElementById("text");
  const list = document.getElementById("fonts");
  const DEFAULT_TEXT = "hello";
  let generation = 0;
  let debounce;

  const render = async (card, pre, font, text, gen) => {
    try {
      const res = await fetch(
        `/api/v2/ascii?text=${encodeURIComponent(text)}&font=${encodeURIComponent(font)}`
      );
      const out = await res.text();
      if (gen === generation) pre.textContent = res.ok ? out : out.trim();
    } catch {
      if (gen === generation) pre.textContent = "Failed to load";
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        observer.unobserve(e.target);
        const { font, pre } = e.target._ctx;
        render(e.target, pre, font, e.target._text, e.target._gen);
      }
    },
    { rootMargin: "400px" }
  );

  const build = (fonts) => {
    generation++;
    observer.disconnect();
    const text = input.value.trim() || DEFAULT_TEXT;
    list.replaceChildren(
      ...fonts.map((font) => {
        const card = document.createElement("section");
        const h = document.createElement("h3");
        h.textContent = font;
        const copy = document.createElement("button");
        copy.type = "button";
        copy.textContent = "Copy";
        const pre = document.createElement("pre");
        pre.textContent = "…";
        copy.addEventListener("click", async () => {
          await navigator.clipboard.writeText(pre.textContent);
          copy.textContent = "Copied";
          setTimeout(() => (copy.textContent = "Copy"), 1200);
        });
        const head = document.createElement("div");
        head.className = "head";
        head.append(h, copy);
        card.append(head, pre);
        card._ctx = { font, pre };
        card._text = text;
        card._gen = generation;
        observer.observe(card);
        return card;
      })
    );
  };

  fetch("/api/v2/fonts")
    .then((r) => r.json())
    .then(({ fonts }) => {
      build(fonts);
      input.addEventListener("input", () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => build(fonts), 300);
      });
    })
    .catch(() => (list.textContent = "Failed to load fonts."));
})();
