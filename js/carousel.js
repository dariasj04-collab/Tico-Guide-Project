/* CAROUSEL
   Changes the route photos automatically or with the arrows. Used on index.html.
   1. Photos and elements from the HTML
   2. Show the photo, the counter and the active step
   3. Next and previous photo
   4. Automatic timer
   5. Click events */

/* Image paths of the photos shown in the carousel */
const images = [
    'media/teleferico',
    'media/catarata-la-fortuna',
    'media/avioneta'
]

/* Tracks which photo is shown (0 is the first one) and the automatic timer */
let index = 0
let interval

/* Time between each photo change (3000 ms = 3 seconds) */
const TIME = 3000

/* Calling elements from the HTML by their id */
const ROUTE_SLIDE = document.getElementById('route-slide')
const NEXT_BUTTON = document.getElementById('next-button')
const BACK_BUTTON = document.getElementById('back-button')
const ROUTE_COUNTER = document.getElementById('route-counter')

/* Route steps list found by their class */
const ROUTE_STEPS = document.querySelectorAll('.route__step')

/* Writes the current photo, updates the counter and highlights the step for this photo */
function showImage() {
    let image = images[index]
    /* Shows the photo with its three formats */
    ROUTE_SLIDE.innerHTML = `
        <picture>
            <source media="(max-width: 820px)" srcset="${image}-movil.webp" type="image/webp">
            <source srcset="${image}.avif" type="image/avif">
            <source srcset="${image}.webp" type="image/webp">
            <img loading="lazy" class="route__img shape__img" src="${image}.jpg" alt="Fotos de viajes por Costa Rica">
        </picture>
    `
    /* Shows which photo we are on (we add 1 because the list starts at 0) */
    /* The counter didn't work because this code was outside the function. Claude (AI) helped me find it by checking my code */
    ROUTE_COUNTER.textContent = `0${index + 1} / 0${images.length}`

    /* Removes all the active steps and shows only the one for the current photo */
    ROUTE_STEPS.forEach((step) => {
        step.classList.remove('route__step--active')
    })

    ROUTE_STEPS[index].classList.add('route__step--active')
}

/* Fades out the current photo, moves to the next one (or back to the first) and fades it in after 300 ms */
function nextImage() {
    ROUTE_SLIDE.style.opacity = '0'
    setTimeout(() => {
        index++
        if (index >= images.length) {
            index = 0
        }
        showImage()
        ROUTE_SLIDE.style.opacity = '100%'
    }, 300)
}

/* Fades out the current photo, moves to the previous one (or to the last) and fades it in after 300 ms */
function backImage() {
    ROUTE_SLIDE.style.opacity = '0'
    setTimeout(() => {
        index--
        if (index < 0) {
            index = images.length - 1
        }
        showImage()
        ROUTE_SLIDE.style.opacity = '100%'
    }, 300)
}

/* Starts the automatic photo change */
function startInterval() {
    interval = setInterval(nextImage, TIME)
}

/* Stops the automatic photo change */
function stopInterval() {
    clearInterval(interval)
}

/* Lets the user change the photo by clicking the arrows and restarts the timer,
   so the photo doesn't change twice in a row */
/* Each arrow has only one click listener. I had two on the next button and it skipped two photos. Claude (AI) helped me find it by checking the prototype and my code */
function handleNext() {
    nextImage()
    stopInterval()
    startInterval()
}

function handleBack() {
    backImage()
    stopInterval()
    startInterval()
}

NEXT_BUTTON.addEventListener('click', handleNext)
BACK_BUTTON.addEventListener('click', handleBack)

/* Starts the automatic photo change when the page loads */
startInterval()


