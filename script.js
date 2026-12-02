document.addEventListener('DOMContentLoaded', () => {
  const popup = document.getElementById('ad-popup');
  const closeBtn = popup ? popup.querySelector('.popup-close') : null;
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');

  // 每次打开或刷新页面都弹出
  if (popup) {
    popup.classList.add('show');
  }

  // 关闭弹窗逻辑
  if (closeBtn && popup) {
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('show');
    });

    popup.addEventListener('click', (e) => {
      if (e.target === popup) {
        popup.classList.remove('show');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popup.classList.contains('show')) {
        popup.classList.remove('show');
      }
    });
  }

  // 移动端菜单切换
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      siteNav.classList.toggle('nav-open');
    });
  }

  // 页脚年份自动更新
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
