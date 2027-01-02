// Revio: tap a poster to open a details window
(function () {
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:0;background:#000c;display:none;align-items:center;justify-content:center;padding:18px;z-index:20";
  box.innerHTML =
    '<div style="width:min(360px,100%);max-height:90vh;overflow:auto;background:#221a40;border:1px solid #ffffff2e;border-radius:20px;padding:16px;text-align:center">' +
    '<img alt="" style="width:60%;border-radius:12px">' +
    '<h3></h3><p class="meta"></p>' +
    '<a class="primary" target="_blank" rel="noopener" style="display:block;text-decoration:none;margin:8px 0">▶️ تریلەر</a>' +
    '<a class="secondary" target="_blank" rel="noopener" style="display:block;text-decoration:none;margin:8px 0">📖 چیرۆک و زانیاری (TMDB)</a>' +
    '<button class="secondary" type="button" style="width:100%">داخستن</button></div>';
  document.body.appendChild(box);

  box.addEventListener("click", e => {
    if (e.target === box || e.target.tagName === "BUTTON") box.style.display = "none";
  });

  document.addEventListener("click", e => {
    const poster = e.target.closest(".movie .poster");
    if (!poster || poster.closest("#tres")) return;
    e.preventDefault();
    e.stopPropagation();

    const card = poster.closest(".movie");
    const title = card.querySelector("h3")?.textContent.trim() || "";
    const img = poster.tagName === "IMG" ? poster : poster.querySelector("img");
    const big = box.querySelector("img");
    big.style.display = img ? "" : "none";
    if (img) big.src = img.src;

    box.querySelector("h3").textContent = title;
    box.querySelector("p").textContent =
      [...card.querySelectorAll(".meta, .rating")].map(x => x.textContent.trim()).join(" · ");
    const links = box.querySelectorAll("a");
    links[0].href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(title + " trailer");
    links[1].href = "https://www.themoviedb.org/search?query=" + encodeURIComponent(title);
    box.style.display = "flex";
  }, true);
})();
