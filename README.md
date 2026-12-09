# NLP Basic – redizajn sajta

Statičan sajt (HTML, CSS, JavaScript), bez backenda. Otvara se duplim klikom na `index.html`.

## Struktura

| Fajl | Šta je u njemu |
|---|---|
| `index.html` | Svi tekstovi i sekcije |
| `css/style.css` | Izgled (boje su na vrhu fajla) |
| `js/config.js` | Datum treninga i link za prijavu |
| `js/main.js` | Popup, odbrojavanje, video, mobilni meni |
| `assets/img/` | Fotografije i logo |
| `robots.txt`, `sitemap.primer.xml` | SEO |

## Fotografije

Za zamenu: ubaci novu sliku u `assets/img/` pod istim imenom, ili u `index.html` promeni `src`.

| Fajl | Gde se vidi |
|---|---|
| `trener-izrez.svg` | Trenerka bez pozadine: prva sekcija |
| `trener-uvod.jpg` | Krug uz kratko predstavljanje (400x400) |
| `trener-bio.jpg` | Biografija (800x720) |
| `polaznik-1.jpg` | Marija Gonko Sakač (400x400) |
| `polaznik-2.jpg` | Boban Blažeski (400x400) |
| `polaznik-3.jpg` | Tamara Antušević (400x400) |
| `polaznik-4.jpg` | Biljana Mitrović (400x400) |
| `promo-baner.svg` | **Još placeholder** (1254x1254) |
| `logo-rba.svg` | **Još placeholder** (260x80) |

Originalni baner i logo na starom sajtu:

- https://statics.myclickfunnels.com/workspace/jPDbNp/image/24412420/file/f1db7f1e3216b27556502906aa090fb1.png
- https://statics.myclickfunnels.com/workspace/jPDbNp/image/16886158/file/5fbffb746325ab49db82d6a7d8b6c675.jpg

## Prijava

Originalna forma je ClickFunnels forma (polja: Ime i Prezime, Email, Telefon, Ime i Prezime Mentora). Ona radi samo na originalnoj stranici, a ta stranica ne dozvoljava ugrađivanje na drugi sajt. Zato dugmad otvaraju popup koji vodi na zvaničnu prijavu, gde posetilac mora još jednom da klikne na dugme.

**Važno:** ne gasi i ne zamenjuj stranicu `svetlanalukic.com/rba-giveaway-dec-lista-dde9b` dok se forma ne prebaci, jer prijava zavisi od nje.

Za formu direktno u popupu: u ClickFunnels-u (ili drugom alatu) napravi formu koja sme da se ugradi i njen link upiši u `signupEmbedUrl` u `js/config.js`.

## Objavljivanje

1. Zameni preostale placeholdere (baner i logo).
2. Postavi sadržaj ovog foldera na hosting, ili u GitHub repozitorijum pa uključi *Settings → Pages*.
3. Kada znaš domen:
   - u `index.html` otkomentariši blok `DOMEN` (canonical, og:url, og:image) i dodaj sliku `assets/img/og-slika.jpg` (1200×630);
   - preimenuj `sitemap.primer.xml` u `sitemap.xml` i upiši domen;
   - u `robots.txt` uključi red `Sitemap:`.
4. Prijavi sajt u Google Search Console.

## Stvari za potvrdu (tekst je ostavljen kao na originalu)

1. Trajanje: „15 sati / 5 dana“ znači 3h dnevno, a kod sertifikata piše „Zoom trening (2h dnevno)“.
2. Pratioci: u kratkom predstavljanju „preko 102.000“, u biografiji „preko 90.000“.
3. Slovne greške: „Beslatan“ (ispod prvog dugmeta), „PCM Tener“, „Orjentisana“, „STA JE SADRŽANO“, „organizovanja“, „u svim biznisa“, „rastu.!“.
4. Na originalu popup odbrojava do 03.09.2025. i prikazuje nule. Ovde sva odbrojavanja idu do 14.12.2026. u 21:00.
5. Originalna stranica ima i drugo odbrojavanje (do 10.12. u 06:00) bez objašnjenja. Nije preneto.
6. Dani 1–5 su vezani za datume 14–18.12. (pon–pet). Original navodi samo raspon.

## Namerno izostavljeno (skriveno i na originalu)

- Stara sekcija „85 nagrada / 42.000 € / iPhone 16 Pro“.
- Šablonski engleski tekst („Lorem ipsum“, „How this is going to work“).
- Prazni linkovi u podnožju (Testimonials, Pricing, Support, Affiliates, Login).

## Dodato

- Pet pojmova ispod prve sekcije (Jasni ciljevi, Nova uverenja…) preuzeto je sa originalnog banera.
- Linijske ikonice i kratki naslovi na karticama dana (npr. „Moćna komunikacija“).
- Tekst u popupu koji objašnjava kako se završava prijava.
- Uzastopni identični završni pozivi na prijavu spojeni su u jedan.

## Dizajn

- Fontovi: Raleway (tekst i naslovi), Archivo Expanded (logotip i brojevi nagrada).
- Boje se menjaju na vrhu `css/style.css` (`--accent` je narandžasta).
- Ikonice su na vrhu `index.html`; koriste se preko `<use href="#i-ime"/>`.
- Odbrojavanje je digitalni sat nacrtan u `js/main.js`.
