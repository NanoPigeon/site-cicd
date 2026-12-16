/* =========================================================
   Сайт «Семь пятниц» — поведение (JS)
   Ответственность файла: только интерактив меню (SRP).
   KISS: без библиотек и лишних абстракций.
   ========================================================= */

(function () {
    var toggle = document.getElementById('menu-button');
    var nav = document.getElementById('primary-navigation');

    if (!toggle || !nav) return;

    function openMenu() {
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Закрыть меню');
        nav.classList.add('navigation--open');
    }

    function closeMenu() {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Открыть меню');
        nav.classList.remove('navigation--open');
    }

    // Переключение по клику/Enter/Space (кнопка доступна с клавиатуры)
    toggle.addEventListener('click', function () {
        if (toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Закрытие меню по клику на ссылку
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    // Закрытие по Esc с возвратом фокуса на кнопку
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('navigation--open')) {
            closeMenu();
            toggle.focus();
        }
    });
})();

// Фильтр (сортировка) событий по типу
(function () {
    var buttons = document.querySelectorAll('.filter-button');
    var cards = document.querySelectorAll('.event-card');

    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            var filter = button.getAttribute('data-filter');

            buttons.forEach(function (b) {
                b.classList.toggle('is-active', b === button);
            });

            cards.forEach(function (card) {
                var match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.hidden = !match;
            });
        });
    });
})();
