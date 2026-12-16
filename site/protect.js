// Keeps the artwork from being saved with a right-click or a drag (no lightbox).
document.querySelectorAll("img").forEach((img) => (img.draggable = false));
document.addEventListener("contextmenu", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});
document.addEventListener("dragstart", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});

// data-crop="top right bottom left" (in % of each side) trims an image's paper
// border: the image is wrapped in a frame with the cropped aspect ratio and
// scaled/shifted inside it so only the artwork shows.
document.querySelectorAll("img[data-crop]").forEach((img) => {
  const [t = 0, r = 0, b = 0, l = 0] = img.dataset.crop
    .split(/\s+/).filter(Boolean).map((v) => parseFloat(v) / 100);
  const frame = document.createElement("span");
  frame.className = "crop";
  Object.entries({ t, r, b, l }).forEach(([k, v]) => frame.style.setProperty(`--${k}`, v));
  img.replaceWith(frame);
  frame.append(img);
  const size = () => {
    if (!img.naturalWidth) return;
    frame.style.aspectRatio = String(
      (img.naturalWidth * (1 - l - r)) / (img.naturalHeight * (1 - t - b))
    );
  };
  if (img.complete) size();
  else img.addEventListener("load", size, { once: true });
});
