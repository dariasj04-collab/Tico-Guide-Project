/* Elements of the responsive menu (the open button, the popup menu window and the close button) */
const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')

/* Clicking the hamburger icon button adds the active class, which shows the popup menu */
TRIGGER_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.add('popup-menu--active')
})

/* Clicking the close icon button removes the active class, which hides the popup menu */
CLOSE_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.remove('popup-menu--active')
})

