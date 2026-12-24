(function () {
    'use strict';

    const switchToEn = document.getElementById('switch-to-en');
    if (switchToEn) {
        switchToEn.addEventListener('click', function () {
            try { localStorage.setItem('imokmama_lang', 'en'); } catch (e) {}
        });
    }

    const switchToRu = document.getElementById('switch-to-ru');
    if (switchToRu) {
        switchToRu.addEventListener('click', function () {
            try { localStorage.setItem('imokmama_lang', 'ru'); } catch (e) {}
        });
    }
})();
