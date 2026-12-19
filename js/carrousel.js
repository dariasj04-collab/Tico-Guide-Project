const images = [
    'media/teleferico',
    'media/catarata-la-fortuna',
    'media/avioneta'
]


let indice = 0

let intervalo

const TIEMPO = 4000

const ROUTE_SLIDE = document.getElementById('route-slide')
const NEXT_BUTTON = document.getElementById('next-button')
const BACK_BUTTON = document.getElementById('back-button')
const ROUTE__COUNTER = document.getElementById('route-counter')
const ROUTE__STEPS = document.querySelectorAll('.route__step')


// Escribe el picture con la imagen actual en sus tres formatos
function mostrarImagen() {
    let imagen = images[indice]
    ROUTE_SLIDE.innerHTML = `
        <picture>
            <source srcset="${imagen}.avif" type="image/avif">
            <source srcset="${imagen}.webp" type="image/webp">
            <img class="route__img shape__img" src="${imagen}.jpg" alt="Fotos de viajes por Costa Rica">
        </picture>
    `

    ROUTE__COUNTER.textContent = `0${indice + 1} / 0${images.length}`

    ROUTE__STEPS.forEach((step) => {
        step.classList.remove('route__step--active')
    })

    ROUTE__STEPS[indice].classList.add('route__step--active')
}

// Pasa a la siguiente imagen
function nextImage() {
    ROUTE_SLIDE.style.opacity = '0'
    setTimeout(() => {
        indice++
        if (indice >= images.length) {
            indice = 0
        }
        mostrarImagen()
        ROUTE_SLIDE.style.opacity = '100%'
    }, 300)
}

// Vuelve a la imagen anterior
function backImage() {
    ROUTE_SLIDE.style.opacity = '0'
    setTimeout(() => {
        indice--
        if (indice < 0) {
            indice = images.length - 1
        }
        mostrarImagen()
        ROUTE_SLIDE.style.opacity = '100%'
    }, 300)
}

// Inicia el cambio automático
function startInterval() {
    intervalo = setInterval(nextImage, TIEMPO)
}

// Detiene el cambio automático
function stopInterval() {
    clearInterval(intervalo)
}

// Flechas
NEXT_BUTTON.addEventListener('click', nextImage)
BACK_BUTTON.addEventListener('click', backImage)

// Pausa al pasar el mouse por la imagen
ROUTE_SLIDE.addEventListener('mouseenter', stopInterval)
ROUTE_SLIDE.addEventListener('mouseleave', startInterval)

// Arranca al cargar la página
startInterval()


