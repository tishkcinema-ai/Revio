// Revio: sort films and series by TMDB score (highest first)
(function () {
  const LABEL = "بەرزترین TMDB";
  let chosen = false;

  function findSelect() {
    return [...document.querySelectorAll("select")].find(s =>
      [...s.options].some(o => o.text.includes("نوێترین")));
  }

  function score(card) {
    const m = card.textContent.match(/TMDB\D*(\d+(\.\d+)?)/);
    return m ? parseFloat(m[1]) : 0;
  }

  function findGrids() {
    const marks = [...document.body.querySelectorAll("*")].filter(el =>
      !/^(SCRIPT|STYLE|OPTION|SELECT)$/.test(el.tagName) &&
      /TMDB\D*\d/.test(el.textContent) &&
      ![...el.children].some(c => /TMDB\D*\d/.test(c.textContent)));
    const grids = new Set();
    marks.forEach(mark => {
      let card = mark;
      while (card.parentElement && card.parentElement !== document.body &&
             marks.filter(m => card.parentElement.contains(m)).length === 1) {
        card = card.parentElement;
      }
      grids.add(card.parentElement);
    });
    return grids;
  }

  function sortCards() {
    const select = findSelect();
    if (!select) return;

    if (![...select.options].some(o => o.value === "tmdb")) {
      select.add(new Option(LABEL, "tmdb"), 0);
      if (!chosen) select.value = "tmdb";
      select.addEventListener("change", () => {
        chosen = true;
        sortCards();
      });
    }
    if (select.value !== "tmdb") return;

    findGrids().forEach(grid => {
      const now = [...grid.children];
      const sorted = [...now].sort((a, b) => score(b) - score(a));
      if (sorted.some((el, i) => el !== now[i])) {
        sorted.forEach(el => grid.appendChild(el));
      }
    });
  }

  let timer;
  new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(sortCards, 100);
  }).observe(document.body, { childList: true, subtree: true });
  sortCards();
})();
