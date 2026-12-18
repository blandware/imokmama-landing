(function () {
    'use strict';

    var COUNTER_ID = 115179150;
    var SCRIPT_URL = 'https://mc.yandex.ru/metrika/tag.js?id=' + COUNTER_ID;

    (function (m, e, t, r, i, k, a) {
        m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
        m[i].l = 1 * new Date();
        for (var j = 0; j < document.scripts.length; j++) {
            if (document.scripts[j].src === r) { return; }
        }
        k = e.createElement(t);
        a = e.getElementsByTagName(t)[0];
        k.async = 1;
        k.src = r;
        a.parentNode.insertBefore(k, a);
    })(window, document, 'script', SCRIPT_URL, 'ym');

    window.ym(COUNTER_ID, 'init', {
        webvisor: true,
        clickmap: true,
        referrer: document.referrer,
        url: location.href,
        accurateTrackBounce: true,
        trackLinks: true
    });

    // Цели на клики по кнопкам скачивания RuStore и перехода в группу ВКонтакте
    document.addEventListener('click', function (e) {
        var summary = e.target.closest('summary');
        if (summary) {
            var details = summary.parentElement;
            // Срабатывает только при открытии закрытого пункта (до переключения атрибута open)
            if (details && !details.hasAttribute('open')) {
                window.ym(COUNTER_ID, 'reachGoal', 'open_faq');
            }
            return;
        }

        var link = e.target.closest('a');
        if (!link || !link.href) return;

        if (link.href.indexOf('com.blandware.imokmama.call') !== -1) {
            window.ym(COUNTER_ID, 'reachGoal', 'click_rustore_call');
        } else if (link.href.indexOf('com.blandware.imokmama') !== -1) {
            window.ym(COUNTER_ID, 'reachGoal', 'click_rustore_sms');
        } else if (link.href.indexOf('vk.ru') !== -1) {
            window.ym(COUNTER_ID, 'reachGoal', 'click_vk');
        }
    });

})();
