// Keeps the artwork from being saved with a right-click or a drag (no lightbox).
document.querySelectorAll("img").forEach((img) => (img.draggable = false));
document.addEventListener("contextmenu", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});
document.addEventListener("dragstart", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});
