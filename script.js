// =====================================================
// ENCICLOPEDIA CIENTÍFICA DIGITAL
// script.js OPTIMIZADO
// =====================================================

// =====================================================
// SCROLL SUAVE
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        const targetId = this.getAttribute('href');

        if(targetId.length > 1){

            e.preventDefault();

            const target =
            document.querySelector(targetId);

            if(target){

                target.scrollIntoView({
                    behavior:'smooth',
                    block:'start'
                });

            }

        }

    });

});

// =====================================================
// LOADER
// =====================================================

window.addEventListener('load', ()=>{

    const loader =
    document.querySelector('.page-loader');

    if(loader){

        setTimeout(()=>{

            loader.classList.add('loader-hidden');

        },1000);

    }

});

// =====================================================
// TRANSICIÓN ENTRE PÁGINAS
// =====================================================

document.querySelectorAll('a').forEach(link=>{

    link.addEventListener('click', function(e){

        const href =
        this.getAttribute('href');

        if(
            href &&
            !href.startsWith('#') &&
            !href.startsWith('http') &&
            !href.startsWith('mailto')
        ){

            e.preventDefault();

            document.body.classList.add(
                'page-transition'
            );

            setTimeout(()=>{

                window.location.href = href;

            },350);

        }

    });

});

// =====================================================
// ANIMACIONES REVEAL
// =====================================================

const revealElements =
document.querySelectorAll(`
.research-card,
.index-card,
.article-section,
.article-content,
.gallery-card,
.editorial-section,
.comparison-card,
.science-box,
.npk-card,
.stat-card
`);

const revealObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add('active');

        }

    });

},{
    threshold:0.12
});

revealElements.forEach(element=>{

    element.classList.add('reveal');

    revealObserver.observe(element);

});

// =====================================================
// PARALLAX HERO
// =====================================================

window.addEventListener('scroll', ()=>{

    const hero =
    document.querySelector('.hero');

    if(hero){

        const scrollY =
        window.scrollY;

        hero.style.backgroundPositionY =
        `${scrollY * 0.35}px`;

    }

});


// =====================================================
// NAVBAR INTELIGENTE
// =====================================================

const navbar =
document.querySelector('.navbar');

let lastScroll = 0;

window.addEventListener('scroll',()=>{

    if(!navbar) return;

    const currentScroll =
    window.pageYOffset;

    if(
        currentScroll > lastScroll &&
        currentScroll > 150
    ){

        navbar.classList.add(
            'nav-hidden'
        );

    }else{

        navbar.classList.remove(
            'nav-hidden'
        );

    }

    lastScroll = currentScroll;

});

// =====================================================
// BARRA DE PROGRESO
// =====================================================

const progressBar =
document.querySelector('.scroll-progress');

window.addEventListener('scroll',()=>{

    if(!progressBar) return;

    const totalHeight =
    document.body.scrollHeight -
    window.innerHeight;

    const progress =
    (window.scrollY / totalHeight) * 100;

    progressBar.style.width =
    progress + '%';

});

// =====================================================
// BOTONES MAGNÉTICOS
// =====================================================

document.querySelectorAll(`
.hero-button,
.editorial-button,
.back-button
`).forEach(button=>{

    button.addEventListener('mousemove',(e)=>{

        const rect =
        button.getBoundingClientRect();

        const x =
        e.clientX - rect.left -
        rect.width / 2;

        const y =
        e.clientY - rect.top -
        rect.height / 2;

        button.style.transform =
        `translate(${x * 0.12}px,
        ${y * 0.12}px)`;

    });

    button.addEventListener('mouseleave',()=>{

        button.style.transform =
        'translate(0px, 0px)';

    });

});

// =====================================================
// MODO LECTURA
// =====================================================

const readingBtn =
document.querySelector(
'.reading-mode-btn'
);

if(readingBtn){

    readingBtn.addEventListener('click',()=>{

        document.body.classList.toggle(
        'reading-mode'
        );

    });

}

// =====================================================
// MINI MAPA DE CAPÍTULOS
// =====================================================

const dots =
document.querySelectorAll(
'.chapter-dot'
);

window.addEventListener('scroll',()=>{

    const scroll =
    window.scrollY;

    dots.forEach((dot,index)=>{

        if(scroll > index * 500){

            dot.classList.add('active');

        }else{

            dot.classList.remove('active');

        }

    });

});

// =====================================================
// CONTADORES ANIMADOS
// =====================================================

const counters =
document.querySelectorAll('.counter');

const counterObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter =
            entry.target;

            const target =
            +counter.getAttribute(
            'data-target'
            );

            let current = 0;

            const increment =
            target / 80;

            const updateCounter = ()=>{

                if(current < target){

                    current += increment;

                    counter.innerText =
                    Math.ceil(current);

                    requestAnimationFrame(
                    updateCounter
                    );

                }else{

                    counter.innerText =
                    target;

                }

            };

            updateCounter();

            counterObserver.unobserve(
            counter
            );

        }

    });

},{
    threshold:0.5
});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

// =====================================================
// BUSCADOR CIENTÍFICO
// =====================================================

// =====================================================
// BUSCADOR PREMIUM
// =====================================================

const searchInput =
document.getElementById('searchInput');

const cards =
document.querySelectorAll('.index-card');

const indexGrid =
document.querySelector('.index-grid');

let noResultsMessage = null;

if(searchInput){

    searchInput.addEventListener('input',()=>{

        const value =
        searchInput.value
        .toLowerCase()
        .trim();

        let visibleCards = 0;

        cards.forEach(card=>{

            const title =
            card.querySelector('h4');

            const paragraph =
            card.querySelector('p');

            const originalTitle =
            title.dataset.original ||
            title.innerText;

            const originalParagraph =
            paragraph.dataset.original ||
            paragraph.innerText;

            title.dataset.original =
            originalTitle;

            paragraph.dataset.original =
            originalParagraph;

            title.innerHTML =
            originalTitle;

            paragraph.innerHTML =
            originalParagraph;

            const fullText =
            (
                originalTitle +
                " " +
                originalParagraph
            )
            .toLowerCase();

            if(fullText.includes(value)){

                card.classList.remove(
                'search-hidden'
                );

                visibleCards++;

                if(value !== ""){

                    const regex =
                    new RegExp(
                    `(${value})`,
                    'gi'
                    );

                    title.innerHTML =
                    originalTitle.replace(
                    regex,
                    `<span class="highlight-text">$1</span>`
                    );

                    paragraph.innerHTML =
                    originalParagraph.replace(
                    regex,
                    `<span class="highlight-text">$1</span>`
                    );

                }

            }else{

                card.classList.add(
                'search-hidden'
                );

            }

        });

        // MENSAJE

        if(visibleCards === 0){

            if(!noResultsMessage){

                noResultsMessage =
                document.createElement('div');

                noResultsMessage.className =
                'no-results';

                noResultsMessage.innerHTML =

                `
                No se encontraron capítulos.
                `;

                indexGrid.appendChild(
                noResultsMessage
                );

            }

        }else{

            if(noResultsMessage){

                noResultsMessage.remove();

                noResultsMessage = null;
            }

        }

    });

}
// =====================================================
// EFECTO FADE IN GENERAL
// =====================================================

document.body.classList.add(
'page-loaded'
);

// =====================================================
// CONSOLA
// =====================================================

console.log(`

ENCICLOPEDIA CIENTÍFICA DIGITAL
Agricultura Regenerativa
Sistema cargado correctamente.

`); // =====================================================
// REVEAL CINEMÁTICO ULTRA
// =====================================================

const cinematicElements =
document.querySelectorAll(

`
.research-card,
.index-card,
.gallery-card,
.editorial-section,
.stat-card,
.timeline-item,
.science-box,
.npk-card,
.comparison-card,
.article-content
`

);

const cinematicObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add('active');

        }

    });

},{
    threshold:0.12
});

cinematicElements.forEach((element,index)=>{

    element.classList.add(
    'reveal-cinematic'
    );

    element.classList.add(
    `reveal-delay-${(index % 4)+1}`
    );

    cinematicObserver.observe(element);

}); // =====================================================
// EFECTO 3D CINEMÁTICO
// =====================================================

const cards3D =
document.querySelectorAll(

`
.index-card,
.gallery-card,
.stat-card,
.comparison-card,
.science-box,
.npk-card
`

);

cards3D.forEach(card=>{

    card.addEventListener('mousemove',(e)=>{

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const centerX =
        rect.width / 2;

        const centerY =
        rect.height / 2;

        const rotateX =
        ((y - centerY) / centerY) * -8;

        const rotateY =
        ((x - centerX) / centerX) * 8;

        card.style.transform =

        `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)
        scale(1.02)
        `;

        card.style.setProperty(
        '--x',
        `${x}px`
        );

        card.style.setProperty(
        '--y',
        `${y}px`
        );

    });

    card.addEventListener('mouseleave',()=>{

        card.style.transform =

        `
        rotateX(0deg)
        rotateY(0deg)
        translateY(0px)
        scale(1)
        `;

    });

}); 