# Apartmani Mihić · Redizajn za sezonu 2027.

Redizajn stranice [apartmani-mihic.hr](https://apartmani-mihic.hr/) gostima olakšava izbor između tri obiteljska apartmana u Srimi kraj Vodica. Gost na mobitelu može usporediti Tijat, Prvić i Zlarin, pogledati fotografije apartmana i vrta te pripremiti upit za odabrani termin. Poruku šalje iz vlastitog e-mail klijenta, a domaćin odgovara o cijeni i raspoloživosti.

**Stanje projekta:** Lokalna verzija redizajna spremna je za pregled u [index.html](index.html). Koraci i uvjeti produkcijske objave zapisani su u [popisu za objavu](docs/launch-checklist.md).

## Predloženi dizajn

Svijetla podloga, tonovi masline i mora te stvarne fotografije kuće, terasa i vrta daju stranici mediteranski karakter. Na malom ekranu gost se kreće kroz jedan stupac. Iz pregleda apartmana otvara detalje, a gumb uz galeriju vodi na obrazac s već odabranim apartmanom.

Jednu statičku stranicu dijele hrvatski, engleski, njemački i slovenski. Poveznica poput `/?lang=de#prvic` vodi izravno na Prvić na odabranom jeziku. Engleski sadržaj i kontakt trebaju biti čitljivi i kad je JavaScript isključen. Predviđena je objava na GitHub Pagesu pod postojećom domenom, bez produkcijskog build koraka.

## Radni dokumenti

Plan s redoslijedom rada, kriterijima prihvata i postupkom povratka nalazi se u [planu implementacije](docs/superpowers/plans/2026-12-05-redizajn.md).

- [Specifikacija redizajna](spec/spec.md) opisuje korisnički tok, tehnička ograničenja, otvorene odluke i kriterije prihvata.
- [Pregled postojećeg sadržaja](docs/content-audit.md) okuplja javno objavljene podatke i vodi do preuzetih fotografija, tlocrta i karte.
- [Cjenik za sezonu 2027.](spec/prices.md) sadrži razdoblja i iznose u eurima. Tijat i Prvić dijele cijene, a Zlarin ima vlastite. Prije javnog prikaza vlasnik potvrđuje iznose, jedinicu obračuna i pravila. Do tada je predviđena poruka „Cijena i raspoloživost na upit”.
- [Upute za agente](AGENTS.md) opisuju rad od inventure postojećeg weba do provjere i objave.

Raspored i tok upita opisani su u [dizajnu za 2027.](docs/design-2027.md).

## Lokalni rad i priprema paketa

Iz korijena projekta koristi Python 3.9 ili noviji. Dodatni paketi nisu potrebni.

| Naredba | Rezultat |
|---|---|
| `python tools/build.py check` | Uspoređuje putanje i veličine arhivskih slika s CSV inventarom. Radi i prije izrade stranice. |
| `python -m http.server 8000 --bind 127.0.0.1` | Lokalni pregled na `http://127.0.0.1:8000/`. Zaustavi ga s Ctrl+C. |
| `python tools/build.py build` | Provjerava inventar i pakira postojeći `index.html`, sadržaj `assets/site/` i prisutne Pages, SEO i migracijske datoteke u `build/apartmani-mihic.zip`. Bez naslovnice završava greškom. |

Odobrene slike za web smjesti u `assets/site/` i iz HTML-a ih poveži tim putanjama. Za završni pregled raspakiraj ZIP u praznu mapu i ondje pokreni isti lokalni poslužitelj. Paket služi za provjeru sadržaja isporuke. GitHub Pages može izravno posluživati iste statičke datoteke.

## Održavanje sadržaja

- Engleske tekstove mijenjaj u HTML-u, ostale jezike u `pageCopy`, a poruke obrasca i e-maila u `inquiryTranslations`.
- Pri promjeni adrese e-pošte ažuriraj poveznice `mailto:` u upitu i kontaktu. Obrazac čita primatelja iz poveznice `#inquiry-email`.
- Pri zamjeni fotografije ažuriraj putanju, dimenzije i opis kadra u svim jezicima.
- Sezonske cijene uređuju se u [projektnom cjeniku](spec/prices.md). Na web ih dodaj nakon potvrde iznosa, jedinice obračuna i pravila.
