/* GALLERY
   Opens the photos in full size. Used on descubre.html.
   1. Photos and elements from the HTML
   2. Show the photo in the viewer
   3. Open the viewer
   4. Next and previous photo
   5. Close the viewer and click events */

/* Image paths and names of the photos shown in the viewer */
const photos = [
    {
        image: 'media/rio-celeste',
        name: 'Catarata del Río Celeste'
    },

    {
        image: 'media/nauyaca',
        name: 'Cataratas Nauyaca'
    },

    {
        image: 'media/playa-conchal',
        name: 'Playa Conchal'
    }
]

/* Tracks which photo is shown (0 is the first one) */
let index = 0

/* Calling elements from the HTML by their id */
const VIEWER = document.getElementById('viewer')
const VIEWER_IMAGE = document.getElementById('viewer-image')
const VIEWER_COUNTER = document.getElementById('viewer-counter')
const VIEWER_NAME = document.getElementById('viewer-name')
const VIEWER_CLOSE = document.getElementById('viewer-close')
const VIEWER_NEXT = document.getElementById('viewer-next')
const VIEWER_BACK = document.getElementById('viewer-back')

/* Gallery buttons that open the photo in full size */
const EXPAND_BUTTONS = document.querySelectorAll('.gallery__expand')

/* Loads the selected photo in the viewer with its image, name and counter */
function showImage() {
    let photo = photos[index]
    VIEWER_IMAGE.innerHTML = `
       <picture>
            <source media="(max-width: 820px)" srcset="${photo.image}-movil.webp" type="image/webp">
            <source srcset="${photo.image}.avif" type="image/avif">
            <source srcset="${photo.image}.webp" type="image/webp">
            <img loading="lazy" src="${photo.image}.jpg" alt="${photo.name}">
        </picture>
    `
    VIEWER_COUNTER.textContent = `0${index + 1} / 0${photos.length}`
    VIEWER_NAME.textContent = photo.name
}

/* Opens the viewer showing the photo of the button clicked. The i of forEach tells which button was clicked; I checked it on MDN and with AI help */
EXPAND_BUTTONS.forEach((button, i) => {
    button.addEventListener('click', () => {
        index = i
        showImage()
        VIEWER.classList.add('viewer--active')
    })
})

/* Moves to the next photo with the right arrow (back to the first one at the end) */

function nextPhoto() {
    index++
    if (index >= photos.length) {
        index = 0
    }
    showImage()
}

/* Moves to the previous photo with the left arrow (to the last one at the start) */

function backPhoto() {
    index--
    if (index < 0) {
        index = photos.length - 1
    }
    showImage()
}

/* Closes the viewer when the close icon is clicked */

function closeViewer() {
    VIEWER.classList.remove('viewer--active')
}

VIEWER_NEXT.addEventListener('click', nextPhoto)
VIEWER_BACK.addEventListener('click', backPhoto)
VIEWER_CLOSE.addEventListener('click', closeViewer)


