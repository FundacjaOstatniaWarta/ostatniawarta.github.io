/*
  Fundacja „Ostatnia Warta” – wspólny skrypt wszystkich stron.
  Wczytywany w <head> PRZED tagiem Google (gtag.js).

  1. Zgody na pliki cookie (Google Consent Mode v2):
     - domyślnie Google Analytics i Google Ads działają bez plików cookie (zgoda „odmowa”),
     - po kliknięciu „Akceptuję” zgoda jest zapamiętywana w przeglądarce,
     - link „Ustawienia plików cookie” w stopce (atrybut data-ow-zgody) ponownie otwiera baner.
  2. Zegar w nagłówku: wskazówka godzinowa i minutowa, bez sekundnika
     (ruch co sekundę rozprasza i nie da się go zatrzymać – wymóg dostępności).
  3. Zdarzenia Google Analytics dla linków z atrybutem data-ow-zdarzenie.
*/
(function () {
  'use strict';

  var KLUCZ = 'ow_zgoda'; // 'tak' albo 'nie'

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  function zgody(wartosc) {
    return {
      ad_storage: wartosc,
      ad_user_data: wartosc,
      ad_personalization: wartosc,
      analytics_storage: wartosc
    };
  }

  var zapisana = null;
  try { zapisana = window.localStorage.getItem(KLUCZ); } catch (e) { /* brak dostępu do pamięci */ }

  gtag('consent', 'default', zgody('denied'));
  if (zapisana === 'tak') { gtag('consent', 'update', zgody('granted')); }
  gtag('js', new Date());
  gtag('config', 'G-Z3VQ06C7HQ');
  gtag('config', 'AW-18086071578');

  var EN = (document.documentElement.getAttribute('lang') || '').toLowerCase().indexOf('en') === 0;
  var T = EN ? {
    region: 'Cookie consent',
    tekst: 'We use Google Analytics and Google Ads cookies to understand how people find us and to measure our campaigns. They are only set if you agree. You can change your choice at any time via the link in the footer.',
    polityka: 'Privacy Policy',
    polityka_url: 'polityka-prywatnosci_en.html',
    tak: 'Accept',
    nie: 'Reject'
  } : {
    region: 'Zgoda na pliki cookie',
    tekst: 'Używamy plików cookie Google Analytics i Google Ads, aby wiedzieć, jak ludzie do nas trafiają, i mierzyć skuteczność naszych kampanii. Zapisujemy je tylko za Twoją zgodą. Wybór możesz zmienić w każdej chwili – link jest w stopce strony.',
    polityka: 'Polityka prywatności',
    polityka_url: 'polityka-prywatnosci.html',
    tak: 'Akceptuję',
    nie: 'Odrzucam'
  };

  var baner = null;

  function zapisz(wartosc) {
    try { window.localStorage.setItem(KLUCZ, wartosc); } catch (e) { /* trudno – zapytamy ponownie */ }
    gtag('consent', 'update', zgody(wartosc === 'tak' ? 'granted' : 'denied'));
    ukryj();
  }

  function zbuduj() {
    baner = document.createElement('div');
    baner.id = 'ow-zgody';
    baner.setAttribute('role', 'region');
    baner.setAttribute('aria-label', T.region);
    baner.innerHTML =
      '<div class="ow-zgody-wnetrze">' +
        '<p>' + T.tekst + ' <a href="' + T.polityka_url + '">' + T.polityka + '</a>.</p>' +
        '<div class="ow-zgody-przyciski">' +
          '<button type="button" data-wybor="tak">' + T.tak + '</button>' +
          '<button type="button" data-wybor="nie">' + T.nie + '</button>' +
        '</div>' +
      '</div>';
    baner.addEventListener('click', function (e) {
      var wybor = e.target && e.target.getAttribute && e.target.getAttribute('data-wybor');
      if (wybor) { zapisz(wybor); }
    });
    document.body.appendChild(baner);
  }

  function pokaz(ustawFokus) {
    if (!baner) { zbuduj(); }
    baner.hidden = false;
    document.body.classList.add('ow-zgody-widoczne');
    if (ustawFokus) {
      var przycisk = baner.querySelector('button');
      if (przycisk) { przycisk.focus(); }
    }
  }

  function ukryj() {
    if (baner) { baner.hidden = true; }
    document.body.classList.remove('ow-zgody-widoczne');
  }

  function zegar() {
    var wGodz = document.getElementById('hourHand');
    var wMin = document.getElementById('minuteHand');
    if (!wGodz || !wMin) { return; }
    var teraz = new Date();
    var min = teraz.getMinutes();
    wMin.style.transform = 'rotate(' + (min * 6) + 'deg)';
    wGodz.style.transform = 'rotate(' + ((teraz.getHours() % 12) * 30 + min * 0.5) + 'deg)';
  }

  document.addEventListener('DOMContentLoaded', function () {
    zegar();
    window.setInterval(zegar, 30000);

    var linki = document.querySelectorAll('[data-ow-zgody]');
    for (var i = 0; i < linki.length; i++) {
      linki[i].addEventListener('click', function (e) { e.preventDefault(); pokaz(true); });
    }

    if (zapisana !== 'tak' && zapisana !== 'nie') { pokaz(false); }
  });

  /* 3. Zdarzenia Google Analytics dla ważnych kliknięć, np. przycisku zrzutki:
        <a href="..." data-ow-zdarzenie="klik_zrzutka">. Zdarzenie można potem
        oznaczyć w GA4 jako kluczowe i zaimportować do Google Ads jako konwersję. */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-ow-zdarzenie]') : null;
    if (!el) { return; }
    gtag('event', el.getAttribute('data-ow-zdarzenie'), {
      link_url: el.href || '',
      miejsce: window.location.pathname,
      transport_type: 'beacon'
    });
  });
}());
