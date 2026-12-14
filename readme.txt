# Fundacja Ostatnia Warta - Strona Główna (www.ostatniawarta.pl)

Oficjalne repozytorium kodu witryny internetowej Fundacji "Ostatnia Warta" z siedzibą w Gdańsku (KRS: 0001224367).

## O projekcie
Strona została zaprojektowana w czystym HTML5/CSS3. Pełni rolę informacyjną dla:
1. Podopiecznych i ich rodzin.
2. Wolontariuszy (zasady i rekrutacja do Sitting Service).
3. Darczyńców (wsparcie, CSR, konto bankowe Nest Bank).

## Struktura plików
- `index.html` - Główny plik strony (one-pager).
- `polityka-prywatnosci.html` - Podstrona z obowiązkiem informacyjnym RODO.
- `zbiorki.html` - Podstrona kierująca do zbiórek zewnętrznych (Buy Coffee, Patronite, FaniMani, PayPal).
- `progzad.html` - Podstrona dla tych, co zrozumieli swój błąd i chcą aktywnie zadośćuczynić społęczeństwu. 
- `projekty.html` - Ciekawe zadania realizowane przez zespół Ostatniej Warty.
- `robots.txt` - Instrukcje dla robotów sieciowych.

## Kontakt dla administracji IT
Prezes Zarządu / Obsługa IT: Przemysław Belchnerowski
E-mail: kontakt@ostatniawarta.pl

## Wspólne pliki (od grudnia 2026)
- `wspolne.css` – style dostępności (link „Przejdź do treści”, wyraźny fokus, podkreślone linki, ograniczenie animacji) i baner zgód na pliki cookie.
- `wspolne.js` – zgody na pliki cookie (Google Consent Mode v2: bez zgody Google Analytics i Google Ads działają bez cookies) oraz zegar w nagłówku (bez sekundnika).
- `deklaracja-dostepnosci.html` – deklaracja dostępności wymagana ustawą o dostępności cyfrowej; aktualizować datę przeglądu przy większych zmianach.

Każda nowa podstrona (np. wpis na blogu) – najprościej skopiować istniejący wpis jako wzór. Musi mieć:
1. w <head>, zamiast dawnego kodu Google:
       <link rel="stylesheet" href="wspolne.css">
       <script src="wspolne.js"></script>
       <script async src="https://www.googletagmanager.com/gtag/js?id=G-Z3VQ06C7HQ"></script>
2. zaraz po <body>: <a class="skip-link" href="#tresc">Przejdź do treści</a>
3. treść strony między </header> a <footer> objętą znacznikiem <main id="tresc" tabindex="-1"> … </main>
4. w stopce: <p class="ow-stopka-dodatkowa"><a href="deklaracja-dostepnosci.html">Deklaracja dostępności</a> <a href="polityka-prywatnosci.html#cookies" data-ow-zgody>Ustawienia plików cookie</a></p>
5. obrazy zmniejszone do ok. 1400 px szerokości (JPG) i z opisem w atrybucie alt.
