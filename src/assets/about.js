const dialog = document.querySelector('#about-zach');

// Web Awesome 3.16 dismisses on pointerdown. Keep the modal in place until
// release so a held tap can't follow an archive link underneath it.
function onBackdrop(event) {
  const panel = event.composedPath()[0];
  if (!(panel instanceof HTMLDialogElement)) return false;
  const { left, right, top, bottom } = panel.getBoundingClientRect();
  return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
}

let pressedBackdrop = false;
dialog.addEventListener('pointerdown', event => {
  const outside = onBackdrop(event);
  pressedBackdrop = outside && event.isPrimary && event.button === 0;
  if (outside) event.stopPropagation();
}, { capture: true });

dialog.addEventListener('click', event => {
  if (pressedBackdrop && onBackdrop(event)) dialog.open = false;
  pressedBackdrop = false;
});
