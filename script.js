'use strict';

/*
 * Слайдер «Completed projects».
 * Единая структура данных слайдов + одна универсальная функция переключения,
 * которая обновляет все элементы слайда: поля, фотографию и активные состояния
 * ссылок и точек. Кольцевая логика: после последнего слайда открывается первый.
 */

const SLIDES = [
  {
    link: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don\nLCD admiral',
    area: '81 m2',
    time: '3.5 months',
    cost: 'Upon request',
    image: 'images/slide-1.jpg',
    alt: 'Rostov-on-Don, LCD admiral: living room with panoramic windows',
  },
  {
    link: 'Sochi Thieves',
    city: 'Sochi\nThieves',
    area: '105 m2',
    time: '4 months',
    cost: 'Upon request',
    image: 'images/slide-2.jpg',
    alt: 'Sochi, Thieves: living room with a TV zone and a dining group',
  },
  {
    link: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don\nPatriotic',
    area: '93 m2',
    time: '3 months',
    cost: 'Upon request',
    image: 'images/slide-3.jpg',
    alt: 'Rostov-on-Don, Patriotic: living room with white furniture and shelves',
  },
];

const state = {
  index: 0,
};

const elements = {
  city: document.querySelector('[data-fact="city"]'),
  area: document.querySelector('[data-fact="area"]'),
  time: document.querySelector('[data-fact="time"]'),
  cost: document.querySelector('[data-fact="cost"]'),
  photo: document.getElementById('slider-photo'),
  links: Array.from(document.querySelectorAll('.slider__link')),
  dots: Array.from(document.querySelectorAll('.slider__dot')),
  prevButton: document.querySelector('.slider__arrow_prev'),
  nextButton: document.querySelector('.slider__arrow_next'),
};

/**
 * Универсальная функция переключения слайдов.
 * Принимает любой индекс (в том числе отрицательный и за пределами массива)
 * и нормализует его по кольцу.
 */
function showSlide(index) {
  const total = SLIDES.length;
  state.index = ((index % total) + total) % total;

  const slide = SLIDES[state.index];

  elements.city.textContent = slide.city;
  elements.area.textContent = slide.area;
  elements.time.textContent = slide.time;
  elements.cost.textContent = slide.cost;
  elements.photo.src = slide.image;
  elements.photo.alt = slide.alt;

  elements.links.forEach((link, i) => {
    const isActive = i === state.index;
    link.classList.toggle('slider__link_active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  elements.dots.forEach((dot, i) => {
    const isActive = i === state.index;
    dot.classList.toggle('slider__dot_active', isActive);
    if (isActive) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current');
    }
  });
}

function showNextSlide() {
  showSlide(state.index + 1);
}

function showPreviousSlide() {
  showSlide(state.index - 1);
}

elements.nextButton.addEventListener('click', showNextSlide);
elements.prevButton.addEventListener('click', showPreviousSlide);

elements.dots.forEach((dot, i) => {
  dot.addEventListener('click', () => showSlide(i));
});

elements.links.forEach((link, i) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showSlide(i);
  });
});

showSlide(0);