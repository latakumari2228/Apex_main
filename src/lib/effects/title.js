// Tab-away title: changes the tab name while the visitor is on another tab.

export default function initTitle() {
  const title0 = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Come back. The houses miss you.' : title0; });
}
