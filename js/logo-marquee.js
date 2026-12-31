/* Shared reusable logo marquee. Add more asset filenames to LOGO_FILES when needed. */
(() => {
  const scriptUrl = document.currentScript ? document.currentScript.src : window.location.href;
  const LOGO_FILES = ["logo1.png", "logo2.png"];
  const assetUrl = file => new URL("../assets/" + file, scriptUrl).href;

  function makeMarquee(label) {
    const wrap = document.createElement("div");
    wrap.className = "logo-marquee";
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", label || "Swal-Sone-Service featured logos");
    const track = document.createElement("div");
    track.className = "logo-marquee-track";
    // Two identical groups create a seamless, continuously looping right-to-left strip.
    [0, 1].forEach(group => {
      LOGO_FILES.forEach((file, index) => {
        const item = document.createElement("div");
        item.className = "logo-marquee-item";
        item.setAttribute("aria-hidden", group === 1 ? "true" : "false");
        const img = document.createElement("img");
        img.src = assetUrl(file);
        img.alt = group === 0 ? "Swal-Sone-Service logo " + (index + 1) : "";
        img.loading = "lazy";
        item.appendChild(img);
        track.appendChild(item);
      });
    });
    wrap.appendChild(track);
    return wrap;
  }

  const path = window.location.pathname;
  const isTips = path.includes("/running-tips");
  const intro = document.querySelector(".hero, .tips-intro");
  if (intro) intro.parentNode.insertBefore(makeMarquee("Featured logos"), intro);

  // Results is a separate section on the Home page, so it gets its own copy too.
  const results = document.querySelector("#results");
  if (results) results.insertBefore(makeMarquee("Race results section logos"), results.firstChild);
})();