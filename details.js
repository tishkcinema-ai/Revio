// Revio: tap a poster to read the story in Kurdish, inside the site
(function () {
  // Add new films here:  "Exact title": "چیرۆک",
  const STORIES = {
    "Guy Ritchie's The Covenant": "لە جەنگی ئەفغانستاندا، سەربازێکی ئەمریکی و وەرگێڕێکی ئەفغانی پێکەوە ڕووبەڕووی مەترسی دەبنەوە، و پەیمانێک لە نێوانیاندا دروست دەبێت کە تاقی دەکرێتەوە.",
    "The Lord of the Rings: The Two Towers": "دوای پەرتبوونی هاوڕێیانی ئەڵقەکە، فرۆدۆ و سام بەرەو مۆردۆر دەڕۆن، لە کاتێکدا ئەوانی تر خۆیان بۆ بەرگریکردن لە گەلی ڕۆهان ئامادە دەکەن.",
    "The Lord of the Rings: The Return of the King": "فرۆدۆ و سام لە قۆناغی کۆتایی گەشتەکەیاندان بۆ لەناوبردنی ئەڵقەکە، و ئەراگۆرنیش دەبێت سەرکردایەتی مرۆڤەکان بکات لە بەرامبەر هێزەکانی ساورۆن.",
    "Snowpiercer": "دوای ئەوەی جیهان دەبێتە سەهۆڵ، دوایین مرۆڤەکان لەناو شەمەندەفەرێکدا دەژین کە هەرگیز ناوەستێت. هەژارانی دواوەی شەمەندەفەرەکە دژی ستەم ڕادەپەڕن.",
    "Ballerina": "کچێک کە وەک بکوژێکی پیشەیی ڕاهێنراوە، دەکەوێتە شوێن ئەوانەی باوکیان کوشت تا تۆڵەی بکاتەوە.",
    "Sicario": "ئەفسەرێکی ژنی FBI دەچێتە ناو تیمێکی تایبەت بۆ ڕووبەڕووبوونەوەی مافیای مادە هۆشبەرەکان لەسەر سنووری ئەمریکا و مەکسیک."
  };

  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:0;background:#000c;display:none;align-items:center;justify-content:center;padding:18px;z-index:20";
  box.innerHTML =
    '<div style="width:min(380px,100%);max-height:90vh;overflow:auto;background:#0c1423;border:1px solid #ffffff2e;border-radius:20px;padding:18px">' +
    '<img alt="" style="display:block;width:55%;margin:auto;border-radius:12px">' +
    '<h3 style="text-align:center"></h3><p class="meta" style="text-align:center"></p>' +
    '<h4 style="color:#e0ad2b;border-inline-start:3px solid #e0ad2b;padding-inline-start:10px">چیرۆک</h4>' +
    '<p class="story" dir="rtl" style="line-height:2"></p>' +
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
    big.style.display = img ? "block" : "none";
    if (img) big.src = img.src;

    box.querySelector("h3").textContent = title;
    box.querySelector(".meta").textContent =
      [...card.querySelectorAll(".meta, .rating")].map(x => x.textContent.trim()).join(" · ");
    box.querySelector(".story").textContent =
      STORIES[title] || "هێشتا چیرۆک بۆ ئەم بەرهەمە نەنووسراوە.";
    box.style.display = "flex";
  }, true);
})();
