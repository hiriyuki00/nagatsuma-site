// アクセスの地図（T2）：ボタンを押したときだけ Googleマップの埋め込みを差し込む。押すまでGoogleへは通信しない。
document.querySelectorAll<HTMLElement>('[data-map]').forEach((box) => {
  const btn = box.querySelector<HTMLButtonElement>('[data-map-load]');
  const frame = box.querySelector<HTMLElement>('[data-map-frame]');
  if (!btn || !frame) return;
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = box.dataset.src!;
    iframe.title = box.dataset.title!;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.className = 'absolute inset-0 size-full border-0';
    frame.replaceChildren(iframe);
    iframe.focus();
  });
});
