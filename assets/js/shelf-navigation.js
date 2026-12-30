// Shelf のページ先頭ボタン。カテゴリ間の移動は通常の HTML リンクで行う。
const pageTop = document.getElementById('pagetop');
if (pageTop) {
  const updatePageTop = () => {
    pageTop.hidden = window.scrollY < 100;
  };
  window.addEventListener('scroll', updatePageTop, { passive: true });
  updatePageTop();
}
