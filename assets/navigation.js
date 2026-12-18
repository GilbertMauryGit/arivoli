(() => {
const header = document.querySelector('.site-menu');
const menus = header.querySelectorAll('details');

function closeMenus(except) {
  for (const menu of menus) {
    if (menu !== except) menu.open = false;
  }
}

for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (menu.open) closeMenus(menu);
  });
}
document.addEventListener('click', event => {
  if (!header.contains(event.target)) closeMenus();
});
header.addEventListener('focusout', event => {
  for (const menu of menus) {
    if (!menu.contains(event.relatedTarget)) menu.open = false;
  }
});
header.addEventListener('keydown', event => {
  const menu = event.target.closest('details[open]');
  if (event.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
    event.preventDefault();
  }
});

})();
