(() => {
  const dialog = document.querySelector("#test-popup");
  const label = dialog?.querySelector("[data-popup-label]");
  if (!dialog || !label || typeof dialog.showModal !== "function") return;

  let backdropDown = false;

  // 각 버튼의 이름만 바꿔 같은 팝업을 사용한다. 실제 메뉴·지도·문의는 이곳에서 호출하지 않는다.
  document.querySelectorAll("button[data-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      if (dialog.open) return;
      backdropDown = false;
      // 기본 dialog가 닫힐 때 돌아갈 포커스 위치를 열기 전에 지정한다.
      button.focus({ preventScroll: true });
      label.textContent = button.dataset.preview || button.textContent.trim();
      dialog.showModal();
    });
  });

  // 팝업 안에서 누른 채 바깥으로 끌었을 때는 실수로 닫히지 않게 한다.
  dialog.addEventListener("pointerdown", (event) => { backdropDown = event.target === dialog; });
  dialog.addEventListener("click", (event) => {
    if (backdropDown && event.target === dialog) dialog.close();
    backdropDown = false;
  });

  // 페이지 안을 이동하는 모바일 내비 링크는 목록만 닫는다. 팝업 버튼은 포커스 복귀를 위해 열린 채로 둔다.
  const nav = document.querySelector(".mobile-nav");
  nav?.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => { nav.open = false; });
  });
})();
