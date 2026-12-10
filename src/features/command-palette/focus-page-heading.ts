export function focusPageHeading() {
  const main = document.getElementById('main');
  const target = main?.querySelector<HTMLElement>('h1') ?? main;
  if (!target) {
    return;
  }
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}
