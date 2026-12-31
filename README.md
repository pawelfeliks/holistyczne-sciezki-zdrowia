# Holistyczne Ścieżki Zdrowia

Strona Kamila Wiktora. Gotowe pliki są w `public/`, bez kroku budowania.

Cloudflare publikuje każdą zmianę w gałęzi `main` poleceniem `npx wrangler deploy`. Ustawienia są w `wrangler.jsonc`.

`src/index.js` przekierowuje `www` na adres bez `www`. Podstrony (`dietetyk-wielun`, `trener-personalny-wielun`, `dieta-insulinoopornosc`) mają ten sam układ co strona główna.
