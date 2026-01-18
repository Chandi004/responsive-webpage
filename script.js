/* ================================
   SCROLL ANIMATION
================================ */
const animated = document.querySelectorAll('.fade-in, .slide-up');

window.addEventListener('scroll', () => {
  animated.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
});

/* ================================
   NAVBAR DROPDOWN MENU
================================ */
function toggleMenu(menuId) {
  const menus = document.querySelectorAll('.dropdown');

  menus.forEach(menu => {
    if (menu.id !== menuId) {
      menu.style.display = 'none';
    }
  });

  const selectedMenu = document.getElementById(menuId);
  selectedMenu.style.display =
    selectedMenu.style.display === 'block' ? 'none' : 'block';
}

/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */
document.addEventListener('click', function (e) {
  if (!e.target.closest('.nav-item')) {
    document.querySelectorAll('.dropdown').forEach(menu => {
      menu.style.display = 'none';
    });
  }
});

