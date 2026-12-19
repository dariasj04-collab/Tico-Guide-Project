const regions = [
    {
        name: 'Valle Central',
        image: 'media/hero-descubre',
        alt: 'San José de noche, con las luces de la ciudad y las montañas al fondo',
        description: 'El corazón urbano del país combina patrimonio, mercados, cafetales y volcanes a poca distancia.',
        tags: ['San José', 'Cartago', 'Volcán Poás'],
        highlight: 'Cultura, café y arquitectura histórica',
        zone: 'San José y Cartago',
        ideal: 'Ciudad, cultura y volcanes',
        stay: '2–3 días'
    },
    {
        name: 'Pacífico Norte',
        image: 'media/playa-conchal',
        alt: 'Playa Conchal en Guanacaste, con arena clara y agua turquesa',
        description: 'Playas de arena clara, bosque seco y volcanes activos bajo el sol de Guanacaste.',
        tags: ['Tamarindo', 'Nicoya', 'Rincón de la Vieja'],
        highlight: 'Sabana, tradición sabanera y mar',
        zone: 'Guanacaste',
        ideal: 'Playa, surf y atardeceres',
        stay: '3–4 días'
    },
    {
        name: 'Pacífico Central',
        image: 'media/mirador-manuel-antonio',
        alt: 'Costa de Manuel Antonio al atardecer vista desde un mirador',
        description: 'Playas cercanas a la capital, parques nacionales y pueblos costeros con mucho ambiente.',
        tags: ['Jacó', 'Quepos', 'Manuel Antonio'],
        highlight: 'La selva llega hasta el mar',
        zone: 'Puntarenas y Quepos',
        ideal: 'Parques y playa',
        stay: '2–3 días'
    },
    {
        name: 'Pacífico Sur',
        image: 'media/playa-pacifico',
        alt: 'Playa del Pacífico de arena clara y agua turquesa',
        description: 'Selva densa, ballenas y playas poco concurridas en una de las zonas más biodiversas del país.',
        tags: ['Uvita', 'Bahía Drake', 'Corcovado'],
        highlight: 'Biodiversidad y avistamiento de ballenas',
        zone: 'Península de Osa',
        ideal: 'Naturaleza y fauna',
        stay: '3–4 días'
    },
    {
        name: 'Caribe',
        image: 'media/playa-caribe',
        alt: 'Vista aérea de una playa del Caribe junto al bosque tropical',
        description: 'Cultura afrocaribeña, canales, arrecifes y cocina con coco a un ritmo pausado.',
        tags: ['Puerto Viejo', 'Cahuita', 'Tortuguero'],
        highlight: 'Sabor caribeño y tortugas marinas',
        zone: 'Limón',
        ideal: 'Cultura, playa y fauna',
        stay: '3–4 días'
    },
    {
        name: 'Zona Norte',
        image: 'media/arenal-laguna',
        alt: 'Volcán Arenal con turistas en kayaks en la laguna',
        description: 'Volcanes, aguas termales, ríos y llanuras verdes para quienes buscan aventura.',
        tags: ['La Fortuna', 'Sarapiquí', 'Río Celeste'],
        highlight: 'Volcán Arenal y aguas termales',
        zone: 'San Carlos y alrededores',
        ideal: 'Aventura y termales',
        stay: '2–3 días'
    }
]

let indice = 0
let intervalo

const TIEMPO = 3000
const REGION_HEADER = document.getElementById('region-header')
const REGION_CARD = document.getElementById('region-card')
const REGION_FACTS = document.getElementById('region-facts')
const REGION_SELECTORS = document.querySelectorAll('.regions__selector')
const REGION_MARKS = document.querySelectorAll('.marker')

function mostrarRegion() {
    let region = regions[indice]

    // Arma las etiquetas recorriendo el array de tags
    let tagsHTML = ''
    region.tags.forEach((tag) => {
        tagsHTML += `<span class="tag tag--mint">${tag}</span>`
    })

    REGION_HEADER.innerHTML = `
        <div>
            <p class="eyebrow">Región seleccionada</p>
            <h3>${region.name}</h3>
        </div>
        <p class="eyebrow">0${indice + 1} / 0${regions.length}</p>
    `

    REGION_CARD.innerHTML = `
        <picture>
            <source srcset="${region.image}.avif" type="image/avif">
            <source srcset="${region.image}.webp" type="image/webp">
            <img src="${region.image}.jpg" alt="${region.alt}">
        </picture>
        <div class="regions__cards-body">
            <p>${region.description}</p>
            <div class="tag-group">${tagsHTML}</div>
            <div class="regions__cards-highlight">
                <p class="eyebrow">Lo que la distingue</p>
                <p>${region.highlight}</p>
            </div>
            <a href="#destination" class="link-arrow">Explorar la región <i class="ri-arrow-right-long-line"></i></a>
        </div>
    `

    REGION_FACTS.innerHTML = `
        <div class="regions__fact">
            <p class="eyebrow">Zona principal</p>
            <p>${region.zone}</p>
        </div>
        <div class="regions__fact">
            <p class="eyebrow">Ideal para</p>
            <p>${region.ideal}</p>
        </div>
        <div class="regions__fact">
            <p class="eyebrow">Estadía sugerida</p>
            <p>${region.stay}</p>
        </div>
    `
    // Marca la región activa en la lista
    REGION_SELECTORS.forEach((selector) => {
        selector.classList.remove('regions__selector--active')
    })
    REGION_SELECTORS[indice].classList.add('regions__selector--active')

    // Marca el punto activo en el mapa
    REGION_MARKS.forEach((mark) => {
        mark.classList.remove('marker--active')
    })
    REGION_MARKS[indice].classList.add('marker--active')

    // Elegir una región desde la lista
    REGION_SELECTORS.forEach((selector, i) => {
        selector.addEventListener('click', () => {
            indice = i
            mostrarRegion()
            stopInterval()
            startInterval()
        })
    })

    // Elegir una región desde el mapa
    REGION_MARKS.forEach((mark, i) => {
        mark.addEventListener('click', () => {
            indice = i
            mostrarRegion()
            stopInterval()
            startInterval()
        })
    })
}

// Pasa a la siguiente región
function nextRegion() {
    indice++
    if (indice >= regions.length) {
        indice = 0
    }
    mostrarRegion()
}

function startInterval() {
    intervalo = setInterval(nextRegion, TIEMPO)
}

function stopInterval() {
    clearInterval(intervalo)
}

// Muestra la primera región y arranca el cambio automático
mostrarRegion()
startInterval()

