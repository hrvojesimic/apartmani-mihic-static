# Upute za rad na redizajnu Apartmana Mihić

Ove upute vrijede za cijeli projekt. Prije rada pročitaj [specifikaciju](spec/spec.md), a za promjene cijena i [sezonski cjenik](spec/prices.md).

## Redoslijed rada

1. Primijeni dostupne Superpowers vještine ili njihove ekvivalente prema odjeljku 0 specifikacije. Najprije usporedi radnu mapu s objavljenim webom. Provjeri Git repozitorij, izvor objave, domenu, stare jezične URL-ove i dostupne fotografije. Nalaze zapiši u `docs/content-audit.md`. Označi što je nepotvrđeno.
2. Pripremi jedan preporučeni dizajn za mobitel i desktop. Pokaži kako gost bira apartman, pregledava galeriju, mijenja jezik i dolazi do upita. Za stare adrese `/index.hr.html`, `/index.de.html` i `/index.sl.html` objasni posljedice uklanjanja i mogućnost triju malih preusmjeravanja. Zabilježi odluku vlasnika prije promjene tih adresa.
3. Nakon odobrenja dizajna napiši plan s konkretnim datotekama, provjerama i postupkom povratka na prethodnu verziju. Nakon odobrenja plana implementiraj ga u izoliranoj grani ili worktreeju.
4. Prije objave pokaži rezultat vlasniku. Za produkcijsku objavu i svaku promjenu DNS-a ili postavki GitHub Pagesa pribavi izričito odobrenje.

## Pravila implementacije

- Održavaj jedan sadržajni `index.html` sa semantičkim HTML-om, CSS-om i običnim JavaScriptom. Zadrži GitHub Pages i postojeću domenu. Produkcija mora raditi bez frameworka, backenda, vanjskog rezervacijskog servisa i build koraka.
- Drži podatke o apartmanima na jednom mjestu. Zadrži nazive Tijat, Prvić i Zlarin u svim prijevodima. Koristi samo autentične fotografije s potvrđenim pravom objave. S vlasnikom provjeri kontakte, pogodnosti i kapacitete. Broj ležajeva nije dovoljan za određivanje maksimalnog broja gostiju.
- Iznose za 2027. preuzmi iz sezonskog cjenika tek nakon potvrde uvjeta objave. Do tada prikaži lokaliziranu poruku o cijeni i raspoloživosti na upit.
- Početni HTML mora sadržavati potpuni engleski tekst i kontakt. Preporučeni redoslijed izbora jezika je valjani `?lang=`, spremljeni izbor, jezik preglednika pa engleski. Pri promjeni jezika sačuvaj sidro sekcije. Lokaliziraj i opise slika, pristupačne nazive kontrola, pogreške te predmet i tijelo e-maila.
- Gumb uz svaki apartman predodabire taj apartman u obrascu. Provjeri da odlazak slijedi nakon dolaska, da je broj odraslih pozitivan cijeli broj, a broj djece nenegativan cijeli broj. Gumb „Pripremi e-mail upit” otvara pravilno kodiran `mailto:`. Ponudi kopiranje poruke i ručni odabir teksta. Gost sam šalje poruku. Podatke obrasca zadrži u memoriji stranice do te radnje.

## Provjera prije isporuke

Koristi matricu iz odjeljka 11 specifikacije. Provjeri sva četiri jezika, izravne poveznice, navigaciju natrag i naprijed te engleski prikaz bez JavaScripta. Prođi tok upita iz sva tri apartmana, uključujući nevaljane datume i ručno kopiranje.

Testiraj prikaz od 320 do 1440 px, upravljanje tipkovnicom te zatvaranje galerije tipkom Escape i povrat fokusa. Zabilježi stvarno izvršene provjere, rezultate mjerenja i preostala ograničenja. Nakon odobrene objave provjeri HTTPS, stare URL-ove i dostupnost slika.
