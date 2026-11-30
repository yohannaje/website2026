// Work gallery: two rows (written in index.html) that scroll sideways together.
// - trims each image's paper border (data-crop="top right bottom left", in %)
// - mouse wheel scrolls horizontally
// - shrinks the logo once the gallery has been scrolled
// - blocks right-click / drag-to-save
const gallery = document.querySelector(".gallery");
const images = [...gallery.querySelectorAll("img")];

// wrap every image in a frame that hides the cropped border; the frame gets the
// cropped aspect ratio as soon as the image's real size is known
images.forEach((img) => {
  img.draggable = false;
  const [t = 0, r = 0, b = 0, l = 0] = (img.dataset.crop || "")
    .split(/\s+/)
    .filter(Boolean)
    .map((v) => parseFloat(v) / 100);
  const frame = document.createElement("span");
  frame.className = "gallery-item";
  frame.style.setProperty("--t", t);
  frame.style.setProperty("--r", r);
  frame.style.setProperty("--b", b);
  frame.style.setProperty("--l", l);
  img.replaceWith(frame);
  frame.append(img);
  const size = () => {
    if (!img.naturalWidth) return;
    const ar = (img.naturalWidth * (1 - l - r)) / (img.naturalHeight * (1 - t - b));
    frame.style.aspectRatio = String(ar);
  };
  if (img.complete) size();
  else img.addEventListener("load", size, { once: true });
});

// vertical wheel → horizontal scroll
gallery.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    gallery.scrollLeft += e.deltaY;
  },
  { passive: false }
);

// shrink the logo to roughly the width of the side-column links once scrolled
const topbar = document.querySelector(".topbar");
function measureLinks() {
  const widths = [...topbar.querySelectorAll(".nav a, .meta a")].map(
    (a) => a.scrollWidth
  );
  topbar.style.setProperty("--brand-compact", `${Math.max(...widths)}px`);
}
measureLinks();
document.fonts?.ready.then(measureLinks);
gallery.addEventListener(
  "scroll",
  () => topbar.classList.toggle("is-compact", gallery.scrollLeft > 24),
  { passive: true }
);

gallery.addEventListener("contextmenu", (e) => e.preventDefault());
gallery.addEventListener("dragstart", (e) => e.preventDefault());

// mobile: one-time "swipe" hint, dismissed as soon as the gallery is scrolled
const swipeHint = document.querySelector(".swipe-hint");
if (swipeHint) {
  if (localStorage.getItem("swipeHintSeen")) {
    swipeHint.remove();
  } else {
    const dismiss = () => {
      swipeHint.classList.add("is-hidden");
      localStorage.setItem("swipeHintSeen", "1");
      setTimeout(() => swipeHint.remove(), 400);
    };
    gallery.addEventListener("scroll", dismiss, { once: true, passive: true });
    gallery.addEventListener("touchmove", dismiss, { once: true, passive: true });
  }
}
