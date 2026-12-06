# Apartmani Mihić — Web 2027
## Product & Technical Specification (za Codex + Superpowers)

**Status:** Draft for design approval  
**Datum:** 2026-11-22  
**Primarna domena:** https://apartmani-mihic.hr/  
**Projekt:** Redizajn postojećeg informativnog weba i unaprjeđenje direktnih rezervacijskih upita za sezonu 2027.  
**Dokument je zahtjevna specifikacija (WHAT/WHY), a ne već odobren implementacijski plan (HOW).**

---

## 0. Uputa Codexu: Superpowers workflow

Rad u **postojećem lokalnom Git repozitoriju**. Koristi instalirani Superpowers workflow, osobito `using-superpowers`, `brainstorming`, `using-git-worktrees`, `writing-plans`, `test-driven-development`, `verification-before-completion`, `requesting-code-review` i `finishing-a-development-branch` (odnosno ekvivalentne dostupne vještine u trenutačnoj verziji). Nemoj pretpostaviti da su nazivi naredbi/slash commandova isti u svakoj verziji; slijedi lokalno instalirane upute.

**Redoslijed rada:**

1. Pregledaj postojeći repozitorij, HTML/CSS/JS, slike, deploy način, domenu i git status. Pročitaj ovu specifikaciju i usporedi je sa stvarnim sadržajem repozitorija. Ne mijenjaj ništa u ovoj fazi.
2. Napiši kratak **audit**: koje informacije postoje, koji su assets dovoljno kvalitetni, što je nepotvrđeno, koje su postojeće javne URL adrese i kako se deploy trenutno odvija. Odvojeno popiši odluke koje zahtijevaju vlasnika.
3. Koristi **brainstorming** za dizajn rješenja. Definiraj informacijsku arhitekturu, vizualni smjer, UX rezervacijskog upita, i18n URL semantiku, migraciju starih URL-ova i rizike. Prikaži 1 preporučeni pristup te samo važne alternative. **Zatraži odobrenje dizajna prije kodiranja.**
4. Nakon odobrenja upotrijebi **writing-plans**: podijeli rad na male provjerljive taskove s datotekama, testovima, kriterijima dovršetka i planom sigurnog deploya. **Zatraži odobrenje plana.**
5. Implementiraj odobreni plan u izoliranoj grani/worktreeju. Testiraj funkcionalnosti i rubne slučajeve, napravi review i demonstriraj rezultat (lokalni URL ili screenshotovi ako imaš prikladne alate).
6. Ne mijenjaj produkciju, DNS ni GitHub Pages postavke bez izričitog odobrenja vlasnika. Ne tvrdi da su testovi/provjere prošli ako ih nisi stvarno izvršio.

**Neosporni projektni okviri:** jedan izvorni HTML dokument za sve jezike; GitHub Pages; postojeća domena; bez runtime frameworka, backenda, komercijalnog booking enginea i build koraka za produkciju. Dopušteni su lokalni medijski assets i minimalne infrastrukturne datoteke potrebne za GitHub Pages. Promjena tog okvira zahtijeva eksplicitno odobrenje vlasnika.

---

## 1. Cilj i mjerila uspjeha

### 1.1 Primarni cilj

Prezentirati tri obiteljska apartmana u Srimi/Vodicama na vjerodostojan, moderan i mobilno optimiziran način te gostima omogućiti da **brzo pošalju kvalitetan direktan upit** za određeni apartman i termin.

### 1.2 Poslovni ishodi

- Veći udio relevantnih direktnih upita i ponovljenih rezervacija.
- Manje ručnog dopisivanja o osnovnim podacima (apartman, datumi, broj gostiju).
- Veće povjerenje zahvaljujući jasnim fotografijama, pogodnostima, lokaciji i informacijama o domaćinima.
- Jednostavno godišnje osvježavanje sadržaja i eventualnih cijena bez posebnih usluga i pretplata.

### 1.3 Produktni indikatori (bez izmišljanja baselinea)

- Gost na mobitelu može do informacije o apartmanu i CTA-u za upit u najviše nekoliko interakcija.
- Svi upiti pripremljeni kroz obrazac sadrže odabrani apartman, ispravne datume i broj gostiju.
- Sva četiri jezika imaju funkcionalno i sadržajno potpun prikaz bez praznih stringova ili miješanja jezika.
- Nema lažne informacije o dostupnosti, potvrdi rezervacije ili sezonskim cijenama.
- Nema stalnog hostinga/booking SaaS troška izvan postojećih obveza za domenu i eventualnih već postojećih usluga.

### 1.4 Izvan opsega / Non-goals

- Automatska potvrda rezervacija ili provjera stvarne raspoloživosti.
- Naplata, kartice, predujmovi i fakturiranje.
- Online korisnički računi, admin panel, CMS ili baza podataka.
- Integracija s Booking.com/Airbnb kanalima u prvoj verziji.
- Blog, newsletter, chatbot, animacije radi animacija i agresivni remarketing.
- Puna četverojezična SEO indeksacija ako je nije moguće pouzdano postići zadanim ograničenjem jednog HTML-a (vidi odjeljak 9).

---

## 2. Postojeće stanje i dokazani sadržaj

Javno dostupni izvori (provjereno 22.11.2026.):

- https://apartmani-mihic.hr/ — engleski/default
- https://apartmani-mihic.hr/index.hr.html — hrvatski
- https://apartmani-mihic.hr/index.de.html — njemački
- https://apartmani-mihic.hr/index.sl.html — slovenski

To su četiri sadašnja javna URL-a; njihova migracija je zaseban zadatak. Javni web prikazuje sljedeće podatke **kao postojeće tvrdnje, ne kao automatski potvrđene podatke za sezonu 2027.**

### 2.1 Apartmani

| Apartman | Vrsta i unutarnja površina | Vanjski prostor | Trenutačno navedeni ležajevi | Kupaonica |
|---|---|---|---|---|
| Tijat | Apartman sa spavaćom sobom, 38 m² | Balkon 8 m² | Bračni krevet + kauč na razvlačenje za dvoje | Kada |
| Prvić | Apartman sa spavaćom sobom, 37 m² | Terasa 50 m² | Bračni krevet + kauč na razvlačenje za dvoje | Tuš |
| Zlarin | Studio, 20 m² | Prizemna terasa 10 m² uz vrt | Bračni krevet + kauč za jednu osobu | Tuš |

**Važno:** maksimalan dozvoljeni kapacitet gostiju **nije potvrđen** samim opisom ležajeva. Ne upisivati `maxGuests=4/4/3` bez vlasnikove potvrde. Nazive apartmana i njihove dijakritike zadržati (Tijat, Prvić, Zlarin).

### 2.2 Ostali postojeći podaci

- Srima, uz Vodice; opis hladovine starih hrastova i vrta s maslinama.
- Prema sadašnjem webu: plaža ~200 m, trgovina ~100 m, centar Vodica ~2 km.
- Parkiranje u dvorištu, vrtna kućica/roštilj i stol u hladu, dječja kućica/igra, ležaljke, Wi-Fi; opremljene kuhinje, klima-uređaj i TV.
- Sadašnji web navodi prijavu od 14:00 i odjavu do 10:00 — potvrditi vrijedi li za 2027.
- Sadašnji javni e-mail: `info@apartmani-mihic.hr`; kontaktni telefoni i imena domaćina su na postojećoj stranici — preuzeti iz repozitorija, **ponovno potvrditi** prije objave.
- Na sadašnjem webu postoje tablice cijena **bez označene godine**. **Nikad ih automatski ne proglasiti cjenikom 2027.**

### 2.3 Inventura sadržaja (obaveza Codexa)

Prije implementacije izradi `docs/content-audit.md` (ili ekvivalent) s popisom:

- Svih trenutno objavljenih fotografija, dimenzija, veličina, kvalitete i kojem apartmanu pripadaju.
- Postojećih opisa i pogodnosti; označi sumnjive, zastarjele ili neskladne podatke.
- Točnih kontaktnih podataka, javne adrese/lokacije ako postoji te trenutnog ponašanja galerija i linkova.
- SEO metapodataka, canonical oznaka, robots/sitemap statusa te svih važnih URL-ova.
- Postojećeg načina GitHub Pages objave, `CNAME` datoteke ako postoji, trenutnog deploy workflowa i načina rada domene.

Ako nešto nije dostupno ili potvrđeno, označi `NEPOTVRĐENO`, ne nagađaj.

---

## 3. Ciljana publika i pozicioniranje

### 3.1 Primarne skupine

- Obitelji s djecom koje vrednuju vrt, prostor i blizinu plaže.
- Parovi i manje grupe kojima je važan miran, funkcionalan smještaj.
- Bivši gosti koji žele jednostavno ponoviti rezervaciju.
- Međunarodni gosti koji pregledavaju web na EN, DE ili SL, kao i domaći gosti na HR.

### 3.2 Poželjna poruka

**Obiteljski apartmani u Srimi, blizu mora, s vrtom i prostorom za odmor.**

Primjer HR hero copyja (prijedlog, vlasnik potvrđuje):

- Eyebrow: `SRIMA · VODICE · DALMACIJA`
- Naslov: `Vaš mirni kutak blizu mora`
- Podnaslov: `Tri ugodna apartmana, prostran vrt i plaža na oko 200 metara.`
- Primarni CTA: `Odaberite apartman`
- Sekundarni CTA: `Pošaljite upit`

Ton: topao, jasan, autentičan i gostoljubiv. Izbjegavati neprovjerljive tvrdnje (`luksuzni`, `najbolji`, `garantirano dostupno`, `boutique resort`).

---

## 4. Informacijska arhitektura (single-page)

Sve glavne sekcije su **unutar jednog `index.html`** s trajnim semantičkim anchorima. Predloženi redoslijed:

1. **Header:** logotip/naziv, navigacija na sekcije, izbor jezika, diskretan CTA za upit.
2. **Hero:** jedna izvrsna stvarna fotografija kuće/vrta, glavna poruka, 1–2 CTA-a, 3–4 ključne činjenice.
3. **Tri apartmana — pregled:** tri pregledne kartice s fotografijom, nazivom, površinom, tipom i pogodnosti koja ih razlikuje.
4. **Detalji Tijat:** galerija, opis, relevantne značajke, vanjski prostor, jasno označen CTA `Upit za Tijat`.
5. **Detalji Prvić:** isti informacijski standard, posebno istaknuta terasa.
6. **Detalji Zlarin:** isti standard, posebno istaknuta prizemna terasa uz vrt.
7. **Vrt i zajednički sadržaji:** autentičan lifestyle prikaz prostora i sadržaja.
8. **Lokacija:** Srima/Vodice, udaljenosti uz vlasnikovu potvrdu, poveznica `Otvori u kartama` bez obaveznog map embeda.
9. **Rezervacijski upit:** jednostavan i jasan obrazac koji priprema e-mail.
10. **Domaćini i kontakt:** potvrđena imena/kontakti, telefoni kao `tel:` i e-mail kao `mailto:`.
11. **Footer:** copyright s aktualnom godinom, kontakt, eventualne nužne pravne informacije, ponovni izbor jezika po potrebi.

Poželjni semantički ID-jevi (ostaju isti na svim jezicima): `#apartments`, `#tijat`, `#prvic`, `#zlarin`, `#garden`, `#location`, `#inquiry`, `#contact`.

### 4.1 UX tok

**Primarni tok:** Landing → odabir apartmana → fotografije i značajke → CTA `Upit za [apartman]` → prethodno odabran apartman u obrascu → datumi + broj gostiju → priprema e-maila → korisnik šalje poruku iz svojeg mail klijenta.

**Alternativni tok:** Landing → lokacija/vrt → upit s izborom apartmana.  
**Brzi tok bivšeg gosta:** izravni link `?lang=de#prvic` ili `?lang=hr#inquiry` → upit.

Gumb za upit mora biti vidljiv i dostupan, bez agresivnog sticky elementa koji prekriva sadržaj na malim ekranima.

### 4.2 Mobile-first zahtjevi

- Jedan stupac, čitljiv redoslijed, jednostavan header/menu, jasni CTA-i.
- Desktop kartice mogu biti u 3 stupca; interijeri i galerije pregledni na obje veličine.
- Nema horizontalnog scrolla na širini 320 px.
- Izbor jezika, galerija i obrazac rade dodirom, tipkovnicom i na touch uređajima.
- Hero slika ne smije otežati čitanje naslovnog teksta.

---

## 5. Vizualni identitet i sadržaj

### 5.1 Smjer

Moderan i miran mediteranski karakter: svijetla pozadina, tonovi masline/salvije i mora, topla neutralna paleta, kvalitetna tipografija, jednostavne ikone, dosta whitespacea. Bez generičkih stock fotografija i bez umjetno izmišljenih sadržaja. Fotografije objekta imaju prioritet nad dekorativnim elementima.

Codex treba u dizajn fazi ponuditi jedan konzistentan vizualni koncept (boje, tipografija, spacing, kartice, CTA, galerije, mobilna i desktop kompozicija) koji vlasnik odobrava prije rada na kompletnom kodu.

### 5.2 Fotografije

- Koristi samo fotografije u vlasništvu/licencirane za objekt; postojeći assets su polazište.
- Poželjno: jedan reprezentativan hero, po nekoliko kvalitetnih fotografija za svaki apartman, terasa, vrt/roštilj, eventualno lokacija ako imamo autentičan materijal.
- Ako fotografije nisu dovoljno kvalitetne, **predloži popis novih kadrova**, ali ne zamjenjuj ih stock/AI generiranim fotografijama niti izmišljaj prikaz objekta.
- Optimizacija i provjera: razumne rezolucije i kompresija, WebP/JPEG prema podršci, `srcset`/`sizes` gdje pomaže, ispravne `width`/`height` ili aspect ratio, lazy-load za slike izvan inicijalnog vidljivog područja, hero bez nepotrebnog lazy loadinga.
- Alt tekst mora opisivati stvarni kadar i biti lokaliziran; dekorativne slike imaju prazan alt.
- Galerija: preferirati lagano rješenje, može nativni `<dialog>` ako je pristupačno, s ESC i fokusom; ne dodavati tešku carousel biblioteku.
- Ne brisati originalne izvore fotografija bez dogovora; sačuvati mogućnost rollbacka.

### 5.3 Podaci o apartmanima

Jedan podatkovni model (u JS unutar HTML-a ili jednostavno DOM označavanje, bez frameworka). **Strukturni podaci** (površina, tip terase, pogodnosti, identifikator apartmana) ne smiju biti duplicirani u četiri prijevoda ako se mogu držati jednom. **Jezični stringovi** su zaseban rječnik.

Novi podaci poput maksimalnog broja osoba, parking mjestu po apartmanu, kućnih ljubimaca ili minimalnog broja noćenja mogu se prikazati **samo nakon potvrde**.

### 5.4 Cijene 2027

- **Ne koristiti zatečene iznose** bez vlasnikove potvrde.
- Default u MVP-u: transparentna poruka `Cijena i raspoloživost na upit` / lokalizirani ekvivalenti.
- Ako vlasnik prije lansiranja odobri cjenik, prikazati jasno **`Cijene za sezonu 2027.`** s razdobljima, valutom, jedinicom (noćenje ili druga), važećim pravilima i kratkim disclaimerom da rezervacija nije potvrđena slanjem upita.
- Ne generirati automatski konačnu cijenu bez jasnih, potvrđenih pravila.

---

## 6. Višejezičnost: jedan HTML i JS i18n

### 6.1 Osnovno pravilo

**Sva četiri jezika dijele isti DOM/HTML predložak.** Jedan `index.html` s internim `<style>` i `<script>` blokovima (odnosno postojećim načinom organizacije ako se tijekom audita pokaže ekvivalentno jednostavan) i jednom strukturiranom tablicom prijevoda. **Bez zasebnih sadržajnih HTML stranica po jeziku.**

Jezici: `en` (engleski), `hr` (hrvatski), `de` (njemački), `sl` (slovenski). U svim jezicima imena apartmana ostaju vlastita imena.

### 6.2 Izbor jezika i URL

Preporučeno ponašanje:

1. Eksplicitni, valjani `?lang=hr|en|de|sl` ima najviši prioritet.
2. U nedostatku parametra, dopušten je prethodno spremljen izbor jezika (`localStorage` ili ekvivalent); ako to ne radi, stranica se ne smije srušiti.
3. Zatim osnovni `navigator.language` / `navigator.languages`; za nepodržane jezike fallback na `en`.
4. Aktivni korisnikov izbor ažurira tekstove i `?lang=...` preko History API-ja bez punog reloadanja; zadržava trenutačni hash/sekciju.
5. `popstate` / Back / Forward mora prikazati ispravan jezik za URL.
6. Ne ubacivati osobne podatke iz obrasca u URL niti spremati upite u localStorage.

**Progressive enhancement:** početni HTML mora imati **potpune, vidljive engleske fallback tekstove** i `lang="en"`, tako da sadržaj i kontakt ostanu upotrebljivi i bez JS-a. Kod aktivacije jezika ažurirati `<html lang>`. Nemoj učitati praznu stranicu pa je tek kasnije sastavljati JavaScriptom.

### 6.3 Što se prevodi

Prevesti ne samo vidljive naslove i gumbe nego i:

- Tekstove sekcija i opise apartmana, CTA-e, galerijske opise i eventualne cijene/uvjete.
- `alt` fotografija, `aria-label`, `title`, `placeholder`, oznake polja i poruke grešaka.
- `document.title`, `meta[name="description"]` i ostale metapodatke koje ima smisla mijenjati u JS-u; napomena: društveni botovi i svi tražilice ne renderiraju JS jednako (vidi SEO).
- Tekstove u generiranom e-mailu (naslov i tijelo), oznake datuma/broja gostiju i linkove za kontakt.

Primjer konvencije: `data-i18n="hero.title"`, `data-i18n-alt="gallery.tijat.1"`, s tekstualnim rječnikom `translations[lang][key]`. Koristi `textContent`/`setAttribute`, a ne nesigurni `innerHTML` iz prijevodnih stringova. Ako jedan tekst zahtijeva formatiranje, koristi semantičku DOM strukturu s odvojenim prevodivim čvorovima.

### 6.4 Potpunost i kvaliteta prijevoda

- Jedinstven popis ključeva i automatska provjera da `hr`, `en`, `de`, `sl` sadrže iste obavezne ključeve.
- Pri nedostajućem ključu u developmentu pokazati konzolno upozorenje; u produkciji sigurni fallback na EN, nikad prazan tekst.
- Unicode/UTF-8; pravilni znakovi `č ć ž š đ` i njemački/slovenski dijakritici.
- Hrvatski sadržaj je referentna semantička verzija; EN/DE/SL nisu doslovan strojni prijevod nego prirodan turistički copy. Tražiti vlasničku lekturu osobito za DE i SL.
- Datum i valuta prikazuju se uz `Intl.DateTimeFormat` / `Intl.NumberFormat` gdje to pomaže; ne mijenjati stvarne ISO vrijednosti datuma.

---

## 7. Rezervacijski upit bez backenda

### 7.1 Namjena

Ovo je **generator strukturiranog e-mail upita**, ne rezervacijski servis. Web ne zna dostupnost i ne potvrđuje termin. Jasno prikazati da će gost nakon pripreme upita **sam poslati poruku iz svojeg e-mail klijenta**. Ne prikazivati lažnu poruku `Upit je poslan` kada je otvoren samo `mailto:`.

### 7.2 Polja

| Polje | Obvezno? | Ponašanje |
|---|---|---|
| Apartman | Da | Select Tijat / Prvić / Zlarin; CTA iz sekcije automatski ga predodabire |
| Datum dolaska | Da | Native `input type=date`; u formularu vidljiv i jasan label |
| Datum odlaska | Da | Mora biti strogo poslije datuma dolaska |
| Odrasli | Da | Pozitivan cijeli broj |
| Djeca | Da | Nenegativan cijeli broj, default 0 |
| Ime | Ne | Uporaba samo za generirani tekst e-maila |
| Dodatna poruka | Ne | Kratki slobodni tekst; ne prikazivati kao HTML |

**Kapacitet:** nemoj blokirati broj gostiju temeljem neprovjerenog maksimalnog kapaciteta apartmana. Nakon vlasnikove potvrde moguće je dodati validaciju s jasnom porukom.

### 7.3 Kontrole i feedback

- Primarni gumb nazvati **`Pripremi e-mail upit`** (i lokalizirati), a ne `Pošalji rezervaciju`.
- Validacija: prazan apartman/datumi, neispravan raspored datuma, nepravilni brojevi, jasno pridružene greške uz polja (`aria-describedby`, focus na prvo nevaljano polje).
- Generiraj smislen lokaliziran `subject` i `body`, ispravno URI kodiran putem `encodeURIComponent`.
- Otvori `mailto:info@apartmani-mihic.hr?...`; ta se adresa mora moći jednostavno konfigurirati i mora biti potvrđena prije lansiranja.
- Zbog korisnika bez konfiguriranog e-mail klijenta: ponuditi uvijek vidljivi e-mail i **`Kopiraj tekst upita`** kao alternativu; ako Clipboard API nije dopušten/dostupan, prikaži tekst u selektabilnom `<textarea>` elementu.
- Ponuditi `Nazovi` (`tel:`) kao drugi direktan kanal. WhatsApp gumb **nije obavezan** i uvodi se samo ako vlasnik potvrdi broj na kojem želi primati takve upite.
- Klik na CTA pojedinog apartmana mora postaviti odabrani apartman, prijeći na `#inquiry`, i po potrebi fokusirati prvo korisno polje.

### 7.4 Primjer sadržaja poruke (ne hardkodirati iznose)

```
Subject: Inquiry — Apartment Prvić — 03 Jul 2027 to 10 Jul 2027

Hello,
I would like to ask about availability and price.
Apartment: Prvić
Arrival: 2027-07-03
Departure: 2027-07-10
Adults: 2
Children: 1
Message: ...

Please let me know whether the dates are available and what the total price would be.
```

Tekst mora biti lokaliziran, uključujući mjesec/format datuma kada se prikazuje korisniku. Za backend ili stvarno slanje poruke izravno s weba potrebno je novo projektno odobrenje.

### 7.5 Privatnost

- Nema pohrane osobnih podataka na serveru weba; polja upita ostaju u memoriji stranice do korisnikova otvaranja e-maila/kopiranja.
- Ne šalji podatke na third-party endpoint, ne spremaj ih u URL, localStorage ili analitiku.
- Ako se kasnije uvedu analitika, embedovi, obrasci preko servisa ili cookieji, zasebno procijeni obveze informiranja i privole prema relevantnim pravilima.

---

## 8. Implementacijska arhitektura

### 8.1 Željena struktura repozitorija

Preferirano (prilagoditi stanju postojećeg projekta):

```text
/
├── index.html                 # JEDINA content-bearing HTML stranica
├── CNAME                      # samo ako je već potreban u postojećem deploy načinu
├── robots.txt                 # ako je potreban
├── sitemap.xml                # opcionalno; isključivo stvarni indeksabilni URL-ovi
├── assets/
│   ├── images/
│   │   ├── hero/...
│   │   ├── tijat/...
│   │   ├── prvic/...
│   │   ├── zlarin/...
│   │   └── garden/...
│   └── favicon.*
└── docs/
    ├── content-audit.md
    ├── design-2027.md
    ├── implementation-plan.md
    └── launch-checklist.md
```

Ne uvoditi `src/`, `dist/`, npm bundler, runtime dependencies, TypeScript toolchain, CSS framework, SPA router ili external hosting samo radi modernizacije. Ako se za testiranje koristi alat poput Playwrighta, to je **development/test-only** i ne mora biti dio produkcijskog deploymenta.

### 8.2 JS/CSS

- Vanilla JS, funkcije malog opsega: `resolveLanguage`, `applyTranslations`, `renderApartmentData` (samo ako treba), `selectApartment`, `validateInquiry`, `buildInquiry`, `openMailClient`, `copyInquiry`.
- Jedan inline `<style>` i jedan/e mali broj organiziranih inline `<script>` blokova unutar `index.html`. Kod mora ostati čitljiv i odvojen komentarima/logičkim cjelinama; ne minificirati ručno.
- Semantičan HTML kao primarni temelj. JavaScript radi lokalizaciju, male UX interakcije i upit; ne gradi cijeli dokument nepotrebno od nule.
- Bez jQueryja i bez CDN ovisnosti. Fontovi: prioritet system font stack; ako se uvede poseban font, lokalno hostati uz provjeru licence.
- Ne koristiti `innerHTML` za podatke gostiju ili prijevode; nema `eval`, inline onclick atributa ni opasnih vanjskih skripti.

### 8.3 Hosting

- Sačuvati postojeću GitHub Pages konfiguraciju i custom domenu; **ne mijenjati DNS**.
- Ne prebacivati na Cloudflare/Vercel/Netlify/Astro/WordPress.
- Ne dodavati GitHub Actions workflow ako postojeći način objave iz brancha radi i ne traži build.
- Prije promjena napraviti revertabilnu granu i dokumentirati poznato dobro stanje; nakon implementacije provjeriti HTTPS i custom domenu.

---

## 9. SEO, URL migracija i realna ograničenja jednog HTML-a

### 9.1 On-page SEO

- Jedan smislen `<h1>`, pravilna struktura `<h2>/<h3>`, opisni naslovi sekcija i link tekstovi.
- `title`, `meta description`, canonical, favicon, robots policy. U početnom HTML-u sav primarni sadržaj i metadata moraju imati **englesku fallback verziju**; JS ažurira naslov/opis za aktivni jezik.
- Osnovni Open Graph/Twitter metapodaci za dijeljenje; razumjeti da botovi često prikazuju statički engleski fallback, ne JS lokaliziranu varijantu.
- Ako se koristi JSON-LD (`LodgingBusiness`, `VacationRental` ili druga odgovarajuća vrsta), objavljivati **samo provjerene činjenice** i pratiti trenutne službene smjernice. Ne izmišljati zvjezdice, Google recenzije, agregirane ocjene, cijene, dostupnost ni udaljenosti.
- Slike: smislen filename i alt, ne keyword stuffing. Bez skrivanja sadržaja od korisnika.

### 9.2 Trade-off koji se ne smije prešutjeti

**Jedan HTML s jezicima zamijenjenim JavaScriptom nije ekvivalentan četirima server-renderanim, odvojeno indeksabilnim jezičnim stranicama.** Google podržava renderiranje JS-a, ali pouzdana višejezična SEO strategija tipično koristi različite URL-ove s vlastitim lokaliziranim HTML sadržajem i `hreflang`. Samo promjena teksta uz `?lang=` ne jamči indeksiranje svih jezika.

**Za MVP:** prioritet je odličan UX i direct sharing jezika, uz jedan glavni SEO URL. Nemoj tvrditi da je `?lang=de` jamstvo posebnog njemačkog Google rezultata. **Nemoj automatski dodavati `hreflang` na četiri JS varijante kao da su neovisne, poslužene statičke HTML stranice** bez dokumentirane odluke i provjere implementacije. Ako SEO po jezičnim tržištima kasnije postane važan, predloži zaseban ADR o build-time generiranju statičkih jezičnih stranica kao moguću **buduću** promjenu uz vlasnikovo odobrenje.

### 9.3 Migracija postojećih URL-ova — decision gate

Trenutno postoje `/`, `/index.hr.html`, `/index.de.html`, `/index.sl.html`.

**Konflikt zahtjeva:** strogo jedan fizički HTML znači da stare jezične adrese mogu vratiti 404; GitHub Pages bez dodatnih datoteka/server pravila ne radi proizvoljne 301 redirecte.

Prije implementacije Codex mora:

1. Provjeriti gdje se stari URL-ovi koriste i jesu li dostupni podaci o indeksaciji/backlinkovima (Search Console ako je vlasnik ima; bez pretpostavke da je dostupna).
2. Predložiti vlasniku **A: striktno jedan HTML** (stari URL-ovi prestaju raditi; dokumentirati SEO/backlink rizik) ili **B: jedan glavni sadržajni HTML + tri mala HTML redirect stuba** prema `/?lang=hr`, `/?lang=de`, `/?lang=sl` (kompromis sa zahtjevom jednog fizičkog HTML-a; client/meta redirect nije jednak pravom server-side 301).
3. Ne uklanjati stare URL-ove niti dodavati redirect stubove bez potvrđene odluke. Ne ostavljati stare pune stranice paralelno sa zastarjelim informacijama.

### 9.4 Canonical i jezici

Dokumentirati odabranu canonical/URL semantiku i provjeriti je u HTML-u i testovima. Predloženi default: glavni canonical `https://apartmani-mihic.hr/`, a `?lang=...` je korisnički shareable prikaz, **ne automatski zasebna SEO landing stranica**. Ako se donese drugačija SEO odluka, zahtijeva eksplicitni design approval.

---

## 10. Accessibility, performance, kvaliteta i sigurnost

### 10.1 Accessibility

- Ciljati WCAG 2.2 AA za funkcije koje web ima; semantički landmarki, skip link, jedan H1.
- Kontrast normalnog teksta barem 4.5:1 gdje je primjenjivo; fokus vidljiv, bez keyboard trapova.
- Sve kontrole (jezik, mobilna navigacija, galerija, obrazac) dostupne tipkovnicom.
- Polja formulara imaju programatski pridružene labelove, validacijske poruke su razumljive i povezane s poljima.
- Galerijski dialog zatvara se tipkom Escape i vraća fokus na element koji ju je otvorio.
- Podržati `prefers-reduced-motion` i izbjegavati nepotrebne/nekontrolirane animacije.

### 10.2 Performance

- Mobile-first i statički HTML; bez nepotrebnog JS-a i third-party skripti.
- Ciljati Lighthouse Mobile Performance >=90 i Accessibility >=95 u reproducibilnoj testnoj konfiguraciji; zabilježiti rezultat i razlog eventualnih odstupanja. To su ciljevi, a ne pretpostavka da će svako mjerenje doseći isti rezultat.
- Ciljati dobre Core Web Vitals (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`) na relevantnim mjerenjima; ako nema field podataka, jasno razlikovati laboratorij i field.
- Spriječiti pomak sadržaja rezervacijom dimenzija slika i slika iznad prevoja; ograničiti količinu sadržaja u prvoj mrežnoj isporuci.

### 10.3 Privatnost i sigurnost

- Po defaultu bez trackera, third-party embeda i kolačića koji nisu nužni. Izbor jezika u localStorage je mala funkcionalna postavka; procijeniti relevantne obveze i dokumentirati.
- Vanjski linkovi s `target="_blank"` koriste `rel="noopener noreferrer"` gdje je prikladno.
- Sanitizacija/interpolacija: ne prikazivati korisnički unos kao HTML; koristiti tekstualne API-je i URL encoding.
- Nema tajnih ključeva/API tokena u public HTML-u. Ne gurati osobne podatke iz upita u URL/analitiku.
- Ne izmišljati pravne dokumente ili podatke o iznajmljivaču; za obvezne kontaktne i privatnosne informacije koristiti vlasnički potvrđene podatke.

---

## 11. Test matrica i acceptance criteria

Implementacija je prihvatljiva tek nakon provjerljivog prolaska sljedećih testova.

### 11.1 Lokalizacija

- [ ] URL `/?lang=hr`, `/?lang=en`, `/?lang=de`, `/?lang=sl` prikazuje ispravan jezik na cijeloj stranici.
- [ ] Nepoznat `?lang=xx` i neispravan parametar imaju siguran fallback, bez JS errora.
- [ ] Jezični izbornik mijenja tekst bez reloadanja i odražava aktivan izbor; link ostaje shareable.
- [ ] `Back/Forward` mijenja jezik u skladu s URL-om.
- [ ] Svi korisniku vidljivi tekstovi, alt/ARIA, greške, booking e-mail tekstovi i naslov stranice su lokalizirani.
- [ ] Script/automatizirana provjera prijavljuje nedostajuće prijevodne ključeve; nijedan obavezni ključ ne nedostaje.
- [ ] Uz isključeni JS sadržaj na engleskom i kontakt i dalje ostaju čitljivi i korisni.

### 11.2 Upit

- [ ] CTA iz Tijata/Prvića/Zlarina predodabire ispravan apartman i skrola na obrazac.
- [ ] Prazni podaci ili odlazak prije/na datum dolaska daju jasnu, lokaliziranu grešku; ne otvara se mailto.
- [ ] Pozitivni odrasli i nenegativni broj djece pravilno se obrađuju.
- [ ] Ispravan obrazac generira pravilno URL-enkodiran `mailto` s predmetom i tijelom na aktivnom jeziku.
- [ ] Korisniku se ne govori `upit poslan`; nema lažne potvrde rezervacije.
- [ ] `Kopiraj tekst upita` radi, a fallback omogućuje ručno kopiranje.
- [ ] Niti jedan uneseni osobni podatak ne pojavljuje se u query stringu, storageu ili mrežnim pozivima.
- [ ] Nema prikaza lažne raspoloživosti ili nepotvrđene cijene.

### 11.3 UX, slike, responzivnost

- [ ] Test širina: 320, 375/390, 768, 1024, 1440 px; nema horizontalnog scrolla i preklapanja.
- [ ] Galerije rade s mišem, dodirom i tipkovnicom; sve slike postoje.
- [ ] Fokus, kontrast, heading hijerarhija i alt tekstovi prolaze provjeru.
- [ ] `prefers-reduced-motion` poštuje se; nema autoplay videa.
- [ ] Nema nepotrebnih third-party JS/HTTP zahtjeva; provjereno u Network tabu.
- [ ] Lighthouse i/ili ekvivalentni rezultati zabilježeni i obrazloženi.

### 11.4 Operativna prihvatljivost

- [ ] Svaki javno iznesen podatak provjeren ili označen kao vlasnički nepotvrđen i izostavljen iz objave.
- [ ] Svi javni kontakt podaci potvrđeni.
- [ ] Odabrana migracijska politika za stare jezične URL-ove odobrena i provedena/testirana.
- [ ] Postojeća domena i deploy i dalje rade nakon objave; TLS/HTTPS, mixed-content i 404 provjere prošle.
- [ ] Promjene su isporučene kroz reviewabilnu granu/PR; postoji rollback.
- [ ] Dostavljene su kratke upute kako promijeniti prijevode, fotografije, kontakt i cjenik iduće godine.

---

## 12. Plan faza (za Codexov `writing-plans`, ne naredba da odmah kodira)

### Faza 0 — Repo + content audit

Isporučiti audit, inventar fotografija, otvorena pitanja i prijedlog migracije URL-a. Nema promjena produkcije.

### Faza 1 — Dizajn / UX approval

Definirati stvarnu stranicu u jednoj cjelini: information architecture, stil, responsive wireframe, galerija, jezični model i tok upita. Predstaviti koncept i zatražiti odobrenje.

### Faza 2 — Plan implementacije

Podijeliti na male zadatke: semantički HTML → responsive CSS → podaci apartmana → slike/galerije → i18n → obrazac → SEO/meta → testovi → priprema deploya. Svaki zadatak mora imati konkretne acceptance testove.

### Faza 3 — Izrada

Implementirati plan; održati čist git diff; ne dirati DNS i postojeću konfiguraciju objave bez razloga.

### Faza 4 — QA i vlasnička verifikacija

Pokazati u browseru sve 4 jezične verzije, sva 3 apartmana, mobilni prikaz i generirani primjer upita. Zatražiti vlasničku potvrdu fotografija, copyja, kontakata i eventualnih cijena.

### Faza 5 — Go-live (isključivo uz odobrenje)

Provjeriti domenu, 404/migraciju, osnovnu indeksaciju, mobilnu brzinu; zabilježiti poznata ograničenja i postupak rollbacka.

---

## 13. Otvorene poslovne odluke — pitati samo ono što blokira dizajn/objavu

| ID | Pitanje | Predloženi default dok nije potvrđeno |
|---|---|---|
| D-01 | Želi li vlasnik doslovno samo 1 `.html` datoteku ili su dopuštena 3 mala redirect stuba za stare URL-ove? | Jedan glavni sadržajni HTML; **ne mijenjati stare URL-ove bez odluke** |
| D-02 | Točne cijene i pravila za 2027.? | `Cijena i raspoloživost na upit` |
| D-03 | Dopušteni maksimalni broj gostiju po apartmanu? | Ne prikazivati broj i ne blokirati formu po kapacitetu |
| D-04 | Jesu li kontakt imena, telefoni i e-mail još važeći? | Preuzeti kao privremeni podatak, zahtijevati potvrdu prije objave |
| D-05 | Koje su najbolje, autentične fotografije i jesu li dopuštene za objavu? | Koristiti samo potvrđene postojeće; zatražiti bolje po potrebi |
| D-06 | Jesu li udaljenosti, pogodnosti, check-in/out i pravila kratkog boravka aktualni? | Ne unositi nove tvrdnje; potvrditi zatečene |
| D-07 | Želi li vlasnik automatsko prepoznavanje jezika? | Da: URL > spremljeni izbor > browser > EN; vidljiva ručna promjena |
| D-08 | WhatsApp kontakt? | Ne u MVP-u dok ne postoji potvrđen broj |
| D-09 | Treba li primarni SEO biti EN ili HR? | EN fallback radi kontinuiteta trenutačnog `/`, uz lako promjenjiv UX jezik |
| D-10 | Postoje li Search Console, Google Business i statistike dolazaka/upita? | Nije blokirajuće; bez potrebe za priključivanjem računa |

Ne postavljati pitanja na koja repozitorij i ovaj dokument već odgovaraju. Prvo dostaviti preporučeni dizajn s jasno označenim pretpostavkama. Ne pretvarati otvorene sadržajne odluke u razlog da se nikakav dizajn ne izradi.

---

## 14. Definition of Done

Dovršeno je kada:

1. Postoji jedna koherentna, pristupačna, brza sadržajna web stranica s jednim HTML izvorom, četiri jezika, tri apartmana, galerijama, vrtom, lokacijom i kontaktima.
2. Direktan rezervacijski upit funkcionira i bez backenda, s jasnom granicom između **pripreme e-maila** i **stvarnog slanja/rezervacije**.
3. Produkcijski build/deploy ne zahtijeva npm/CI build niti vanjske runtime servise; postojeći GitHub Pages i domena su sačuvani.
4. Potvrđene su cijene ili su one svjesno izostavljene; nema izmišljenih činjenica ili dostupnosti.
5. Riješena je i dokumentirana migracija starih jezičnih URL-ova uz odobrenje vlasnika.
6. Postoje reproducibilni rezultati testiranja, pregledljiv diff i upute za buduće održavanje.
7. Vlasnik je odobrio dizajn, implementacijski plan i produkcijsku objavu u odgovarajućim fazama.

---

## 15. Referentne smjernice

- Sadašnji web: https://apartmani-mihic.hr/
- Sadašnje jezične verzije: https://apartmani-mihic.hr/index.hr.html, https://apartmani-mihic.hr/index.de.html, https://apartmani-mihic.hr/index.sl.html
- Superpowers workflow: https://github.com/obra/superpowers
- Google Search Central — multilingual sites: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- Google Search Central — localized versions/hreflang: https://developers.google.com/search/docs/specialty/international/localized-versions
- GitHub Pages custom domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages

**Kraj specifikacije.**
