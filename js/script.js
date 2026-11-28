/* ============================================================
   Фабрика-турсайтов.рф — главный скрипт
   Бургер-меню, Swiper-слайдеры, аккордеон FAQ,
   «Читать далее», отправка форм
   ============================================================ */

(function () {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------- 1. Бургер-меню ---------- */

  function initBurger() {
    const burger = $('.header__burger');
    const nav = $('.header__nav');

    if (!burger || !nav) return;

    const isOpen = () => burger.getAttribute('aria-expanded') === 'true';

    const setState = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('is-locked', open);
    };

    burger.addEventListener('click', () => setState(!isOpen()));

    // Закрытие меню по клику на ссылку
    $$('.header__link', nav).forEach((link) => {
      link.addEventListener('click', () => setState(false));
    });

    // Закрытие по Escape
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !isOpen()) return;
      setState(false);
      burger.focus();
    });

    // Закрытие по клику вне меню
    document.addEventListener('click', (event) => {
      if (!isOpen()) return;
      if (nav.contains(event.target) || burger.contains(event.target)) return;
      setState(false);
    });

    // При переходе на десктопную ширину меню закрывается
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 992 && isOpen()) setState(false);
    });
  }

  /* ---------- 2. Swiper-слайдеры ---------- */

  function initSliders() {
    if (typeof Swiper === 'undefined') return;

    const create = (selector, options) => {
      const element = $(selector);
      if (!element) return null;
      return new Swiper(element, options);
    };

    // Hero
    create('.swiper-hero', {
      slidesPerView: 1,
      spaceBetween: 24,
      rewind: true,
      navigation: {
        nextEl: '.swiper-button-next1',
        prevEl: '.swiper-button-prev1',
      },
      pagination: {
        el: '.swiper-pagination1',
        clickable: true,
      },
      a11y: { enabled: true },
    });

    // Офисы и клиенты
    create('.swiper-offis', {
      slidesPerView: 1,
      spaceBetween: 16,
      rewind: true,
      navigation: {
        nextEl: '.swiper-button-next2',
        prevEl: '.swiper-button-prev2',
      },
      breakpoints: {
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        992: { slidesPerView: 4 },
      },
      a11y: { enabled: true },
    });

    // Отзывы
    create('.swiper-otzivi', {
      slidesPerView: 1,
      rewind: true,
      navigation: {
        nextEl: '.swiper-button-next3',
        prevEl: '.swiper-button-prev3',
      },
      a11y: { enabled: true },
    });

    // Партнёры
    create('.swiper_portner', {
      slidesPerView: 2,
      spaceBetween: 16,
      rewind: true,
      navigation: {
        nextEl: '.swiper-button-next4',
        prevEl: '.swiper-button-prev4',
      },
      breakpoints: {
        576: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        992: { slidesPerView: 5 },
      },
      a11y: { enabled: true },
    });

    // Семинары
    create('.swiper_seminar', {
      slidesPerView: 1,
      spaceBetween: 24,
      rewind: true,
      navigation: {
        nextEl: '.swiper-button-next5',
        prevEl: '.swiper-button-prev5',
      },
      pagination: {
        el: '.swiper-pagination5',
        clickable: true,
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 },
      },
      a11y: { enabled: true },
    });
  }

  /* ---------- 3. Аккордеон FAQ ---------- */

  function initAccordion() {
    const list = $('.accordion-list');

    if (!list || typeof Accordion === 'undefined') return;

    new Accordion(list, {
      elementClass: 'faq__item',
      triggerClass: 'faq__btn',
      panelClass: 'accordion__content',
      activeClass: 'is-active',
      duration: 300,
      collapse: true,
      ariaEnabled: true,
    });
  }

  /* ---------- 4. «Читать далее» в семинарах ---------- */

  function initReadMore() {
    $$('.seminar__more').forEach((button) => {
      const body = button.closest('.seminar__body');
      const text = body ? $('.more', body) : null;

      if (!text) return;

      button.addEventListener('click', () => {
        const isOpen = text.classList.toggle('is-open');

        button.setAttribute('aria-expanded', String(isOpen));
        button.textContent = isOpen ? 'Свернуть' : 'Читать далее';
      });
    });
  }

  /* ---------- 5. Отправка форм ---------- */

  function initForms() {
    $$('.form').forEach((form) => {
      const status = $('.form__status', form);

      form.addEventListener('input', () => {
        if (status) status.textContent = '';
      });

      form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const data = Object.fromEntries(new FormData(form).entries());

        // TODO: заменить на реальную отправку заявки, например:
        // fetch('/api/lead', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(data),
        // });
        console.info('Отправка формы:', data);

        form.reset();

        if (status) {
          status.textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
        }
      });
    });
  }

  /* ---------- 6. Текущий год в подвале ---------- */

  function initYear() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Запуск ---------- */

  document.addEventListener('DOMContentLoaded', () => {
    initBurger();
    initSliders();
    initAccordion();
    initReadMore();
    initForms();
    initYear();
  });
})();