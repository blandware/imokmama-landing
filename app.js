(function () {
    'use strict';

    function normalizeSeoUrls() {
        if (!window.location || !window.location.origin || window.location.origin === 'null') {
            return;
        }
        const path = window.location.pathname;
        const baseDir = path.substring(0, path.lastIndexOf('/') + 1);
        const ruUrl = window.location.origin + baseDir;
        const enUrl = window.location.origin + baseDir + 'index_en.html';
        const isEnPage = path.endsWith('index_en.html');

        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            canonical.href = isEnPage ? enUrl : ruUrl;
        }

        document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (link) {
            const lang = link.getAttribute('hreflang');
            if (lang === 'en') {
                link.href = enUrl;
            } else {
                link.href = ruUrl;
            }
        });
    }

    function isSearchBot() {
        const ua = (navigator.userAgent || '').toLowerCase();
        return /bot|crawler|spider|yandex|google|bing|baidu|duckduck|slurp|mail\.ru/.test(ua);
    }

    function setupLanguageRouting() {
        const switchToEn = document.getElementById('switch-to-en');
        if (switchToEn) {
            switchToEn.addEventListener('click', function () {
                try {
                    localStorage.setItem('imokmama_lang', 'en');
                } catch (e) {}
            });
        }

        const switchToRu = document.getElementById('switch-to-ru');
        if (switchToRu) {
            switchToRu.addEventListener('click', function () {
                try {
                    localStorage.setItem('imokmama_lang', 'ru');
                } catch (e) {}
            });
        }

        if (isSearchBot()) {
            return;
        }

        let savedLang = null;
        try {
            savedLang = localStorage.getItem('imokmama_lang');
        } catch (e) {}

        if (savedLang === 'ru' || savedLang === 'en') {
            return;
        }

        const isEnPage = window.location.pathname.endsWith('index_en.html');
        const sysLang = (navigator.language || navigator.userLanguage || 'ru').toLowerCase();
        const isCisLang = sysLang.startsWith('ru') || sysLang.startsWith('be') || sysLang.startsWith('kk');

        if (!isCisLang && !isEnPage) {
            var targetUrl = './index_en.html';
            var params = new URLSearchParams(window.location.search);

            if (document.referrer && document.referrer.indexOf(window.location.origin) !== 0) {
                params.set('utm_referrer', document.referrer);
            }

            var queryString = params.toString();
            if (queryString) {
                targetUrl += '?' + queryString;
            }

            window.location.replace(targetUrl);
        }

    }

    normalizeSeoUrls();
    setupLanguageRouting();
})();
