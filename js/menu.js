/* MENU
   Opens and closes the mobile menu. Used on the five pages.
   1. Elements from the HTML
   2. Functions to open and close
   3. Click events */

/* Elements of the responsive menu (the open button, the popup menu window and the close button) */
const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')

/* Clicking the hamburger icon button adds the active class, which shows the popup menu */
function openMenu() {
    POPUP_MENU.classList.add('popup-menu--active')
}

/* Clicking the close icon button removes the active class, which hides the popup menu */
function closeMenu() {
    POPUP_MENU.classList.remove('popup-menu--active')
}

TRIGGER_MENU.addEventListener('click', openMenu)
CLOSE_MENU.addEventListener('click', closeMenu)
