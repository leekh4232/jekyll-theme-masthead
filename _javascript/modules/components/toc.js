import { TocMobile as mobile } from './toc/toc-mobile';
import { TocDesktop as desktop } from './toc/toc-desktop';

// The right column is hidden on small screens and when the content is widened
const $panel = document.getElementById('panel-wrapper');
const isDesktop = () => $panel.offsetWidth > 0;

function refresh(desktopMode) {
  if (desktopMode) {
    if (mobile.popupOpened) {
      mobile.hidePopup();
    }

    desktop.refresh();
  } else {
    mobile.refresh();
  }
}

function init() {
  if (document.querySelector('main>article[data-toc="true"]') === null) {
    return;
  }

  // Avoid create multiple instances of Tocbot. Ref: <https://github.com/tscanlin/tocbot/issues/203>
  let desktopMode = isDesktop();
  if (desktopMode) {
    desktop.init();
  } else {
    mobile.init();
  }

  const $tocWrapper = document.getElementById('toc-wrapper');
  $tocWrapper.classList.remove('invisible');

  new ResizeObserver(() => {
    if (desktopMode !== isDesktop()) {
      desktopMode = isDesktop();
      refresh(desktopMode);
    }
  }).observe($panel);
}

export { init as initToc };
