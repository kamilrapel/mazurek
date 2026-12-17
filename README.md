# RKS Mazur Radzymin – propozycje strony

Dwie wersje nowej strony klubu do pokazania klientowi:

- `index.html` – ekran wyboru „Strona 1 / Strona 2”
- `strona-1/` – wersja 1 (kafelki, zdjęcia, ekran powitalny z herbem)
- `strona-2/` – wersja 2 (linie, szerokie napisy, pasek zakładek)

To czysty HTML/CSS/JS, bez serwera i bez instalacji. Strony mają `noindex`, więc nie trafią do Google.

## Jak udostępnić klientowi (GitHub Pages)

1. Repozytorium musi być publiczne (Settings → General → Danger Zone → Change visibility → Public).
   Konto GitHub Pro pozwala na Pages także z prywatnego repozytorium.
2. Settings → Pages → Build and deployment → Source: „Deploy from a branch”, Branch: `main`, folder `/ (root)` → Save.
3. Po 1–2 minutach strona działa pod adresem `https://<login>.github.io/<nazwa-repo>/`.

## Podgląd lokalnie

Wystarczy otworzyć `index.html` w przeglądarce.

Formularze nie mają backendu: otwierają wiadomość e-mail do biura klubu.
