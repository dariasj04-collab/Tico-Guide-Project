/* MAP
   Shows the information of each region, automatically or by clicking the list or the map. Used on explora.html.
   1. Regions information
   2. Elements from the HTML
   3. Show the region
   4. Automatic timer
   5. Click events */

/* AI use: I used Claude (AI) to solve my doubts about how to sync the region list, the map markers and the card, and how to connect my code sections so the functions worked together */

/* Array of objects, one object per region with all the card information to show in the HTML */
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

/* Position of the region that is being shown, it starts at 0 because arrays start counting from 0 */
let index = 0

/* Saves the setInterval so it can be stopped later with clearInterval */
let interval

/* Time between each region change (3000 ms = 3 seconds) */
const TIME = 3000

/* Calling elements from the HTML by their id */
const REGION_HEADER = document.getElementById('region-header')
const REGION_CARD = document.getElementById('region-card')
const REGION_FACTS = document.getElementById('region-facts')

/* Lists with the 6 region buttons and the 6 map markers, found by their class */
const REGION_SELECTORS = document.querySelectorAll('.regions__selector')
const REGION_MARKS = document.querySelectorAll('.marker')

/* Shows the current region: writes its header, card and facts, and highlights it in the list and on the map */
function showRegion() {
    /* Selects the region to show right now and saves it in a short variable to use it more easily */
    let region = regions[index]

    /* tagsHTML starts as an empty text, and += adds one <span> for each tag */
    let tagsHTML = ''
    region.tags.forEach((tag) => {
        tagsHTML += `<span class="tag tag--mint">${tag}</span>`
    })

    /* Shows the selected region in the HTML with innerHTML */
    REGION_HEADER.innerHTML = `
        <div>
            <p class="eyebrow">Región seleccionada</p>
            <h3>${region.name}</h3>
        </div>
        <p class="eyebrow">0${index + 1} / 0${regions.length}</p>
    `

    REGION_CARD.innerHTML = `
        <picture>
            <source media="(max-width: 820px)" srcset="${region.image}-movil.webp" type="image/webp">
            <source srcset="${region.image}.avif" type="image/avif">
            <source srcset="${region.image}.webp" type="image/webp">
            <img loading="lazy" src="${region.image}.jpg" alt="${region.alt}">
        </picture>
        <div class="regions__cards-body">
            <p>${region.description}</p>
            <div class="tag-group">${tagsHTML}</div>
            <div class="regions__cards-highlight">
                <p class="eyebrow">Lo que la distingue</p>
                <p>${region.highlight}</p>
            </div>
            <a href="#destination" class="link-arrow" title="Ver destinos recomendados">Explorar la región <svg class="icon"><use href="#icon-arrow-right-long-line"></use></svg></a>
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
    /* Removes the active class from all buttons and adds it only to the current region */
    REGION_SELECTORS.forEach((selector) => {
        selector.classList.remove('regions__selector--active')
    })
    REGION_SELECTORS[index].classList.add('regions__selector--active')

    /* Removes the active class from all circles and adds it only to the current region */
    REGION_MARKS.forEach((mark) => {
        mark.classList.remove('marker--active')
    })
    REGION_MARKS[index].classList.add('marker--active')
}

/* Moves to the next region (and goes back to the first one at the end) */
function nextRegion() {
    index++
    if (index >= regions.length) {
        index = 0
    }
    showRegion()
}

/* Starts the timer for the automatic region change */
function startInterval() {
    interval = setInterval(nextRegion, TIME)
}

/* Stops the timer for the automatic change */
function stopInterval() {
    clearInterval(interval)
}

/* Clicking a button in the list shows its region (i is its position) and restarts the timer */
REGION_SELECTORS.forEach((selector, i) => {
    selector.addEventListener('click', () => {
        index = i
        showRegion()
        stopInterval()
        startInterval()
    })
})

/* Clicking a circle on the map shows its region and restarts the timer */
REGION_MARKS.forEach((mark, i) => {
    mark.addEventListener('click', () => {
        index = i
        showRegion()
        stopInterval()
        startInterval()
    })
})

/* This is the initial start of the map */
showRegion()
startInterval()

