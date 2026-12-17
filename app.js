(function () {
    'use strict';

    function setupExternalLinks() {
        const scheme = 'https://';
        const rsHost = 'www.' + 'rustore.ru';
        const rsBase = scheme + rsHost + '/catalog/app/';

        const isEnPage = window.location.pathname.endsWith('index_en.html');
        const campaign = isEnPage ? 'landing_en' : 'landing_ru';

        const buildRuStoreUrl = function (pkg) {
            return rsBase + pkg +
                '?utm_source=landing' +
                '&utm_medium=rustore_badge' +
                '&utm_campaign=' + campaign;
        };


        const smsLink = document.getElementById('link-rustore-sms');
        if (smsLink) {
            smsLink.href = buildRuStoreUrl('com.blandware.imokmama');
        }

        const callLink = document.getElementById('link-rustore-call');
        if (callLink) {
            callLink.href = buildRuStoreUrl('com.blandware.imokmama.call');
        }

        const vkLink = document.getElementById('link-vk');
        if (vkLink) {
            vkLink.href = scheme + 'vk.ru' + '/gre_fam';
        }
    }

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

        // Не перенаправляем поисковых роботов при сканировании страниц
        if (isSearchBot()) {
            return;
        }

        let savedLang = null;
        try {
            savedLang = localStorage.getItem('imokmama_lang');
        } catch (e) {}

        // Если пользователь уже сделал осознанный выбор языка — ничего не меняем
        if (savedLang === 'ru' || savedLang === 'en') {
            return;
        }

        const isEnPage = window.location.pathname.endsWith('index_en.html');
        const sysLang = (navigator.language || navigator.userLanguage || 'ru').toLowerCase();
        const isCisLang = sysLang.startsWith('ru') || sysLang.startsWith('be') || sysLang.startsWith('kk');

        if (!isCisLang && !isEnPage) {
            window.location.replace('./index_en.html');
        }
    }

    setupExternalLinks();
    normalizeSeoUrls();
    setupLanguageRouting();
})();
