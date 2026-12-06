# Provjera izdanja za sezonu 2027.

## Lokalno provjereno

- [x] Statički testovi `python -m unittest discover -s tests -p test_static.py` i provjera ZIP-a `python -m zipfile -t build/apartmani-mihic.zip`.
- [x] Chrome i Playwright nad raspakiranim ZIP-om. Četiri jezika na 320, 390, 768, 1024 i 1440 px, povijest jezika, engleski bez JavaScripta, galerija tipkovnicom i povrat fokusa.
- [x] Predodabir sva tri apartmana, odbijanje jednakih datuma, četiri lokalizirana nacrta, kopiranje i ručni odabir teksta. Provjereno da primjer poruke nije u adresi stranice ili lokalnoj pohrani.
- [x] Lighthouse 13.7, mobilni profil, lokalni HTTP i hrvatski prikaz. Performanse 96/100, pristupačnost 100/100. Laboratorijski LCP 2,7 s prema cilju 2,5 s. Nakon objave provjeriti na produkcijskoj adresi.

Za ponavljanje iz korijena projekta instaliraj alate za provjeru naredbom `npm install --prefix build/qa playwright-core lighthouse`. Raspakiraj ZIP i posluži ga prema README-u. U PowerShellu postavi `$env:NODE_PATH=(Resolve-Path build/qa/node_modules).Path` i pokreni `node tests/browser.cjs`. Test koristi lokalni Chrome i port 8000, uz mogućnost postavljanja `SITE_URL` i `CHROME_PATH`.

## Prije produkcijske objave

- [ ] Na stvarnom uređaju pregledati dodirne kontrole, kontrast i ponašanje uz smanjeno kretanje. Provjeriti stvarno otvaranje nacrta u konfiguriranom e-mail klijentu.
- [ ] Potvrditi fotografije i prava, javne kontakte, podatke o objektu i uvjete eventualne objave cijena.
- [ ] Utvrditi produkcijski repozitorij, Pages granu i prethodno ispravno izdanje. Potvrditi odluku za tri stare jezične adrese.
- [ ] Nakon odobrenja objaviti pregledanu verziju. Provjeriti HTTPS, slike, stare adrese i funkcioniranje upita. Ako provjera ne prođe, vratiti prethodno ispravno izdanje i ponoviti provjere.
