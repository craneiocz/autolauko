# AUTO LAUKÓ: design a SEO ověření

Datum: 30. 11. 2026. Úpravy jsou připravené v repozitáři, bez nasazení.

## Druhá designová verze po připomínce uživatele

První návrh byl uživatelem odmítnut. Aktuální verze proto znovu vychází z původního webu: velký žlutobílý wordmark AUTO LAUKÓ v písmu Orbitron, fotografie vlevo na desktopu a všech šest služeb přímo vedle ní. Běžné texty zůstávají v čitelném Manrope.

Unslop audit prvního pokusu: oslabená identita značky, příliš velké sekční mezery, malý přehled služeb až pod hero a obecné redakční nadpisy. Nahrazeno kompaktnější kompozicí, konkrétními nadpisy a jasně oddělenými bloky služeb. Záře ani pulzování se nevrátily.

Na mobilu je pořadí text, telefon, služby, fotografie. Ověřeno na šířkách 360, 390, 768 a 1440 px, bez zjištěného přetékání. Při šířce 360 px končí hlavní telefonní akce přibližně na 378 px od vrchu a přehled služeb na 669 px, tedy před fotografií. Menu a Escape fungují.

Aktuálně změřený kontrast: hlavní text 17,61 : 1, vedlejší text úvodu 9,55 : 1 a primární tlačítko 12,69 : 1. Vykreslená stránka má jeden H1, šest služeb v úvodu, načtené obrázky a žádné CSS animace. Build, TypeScript, lint upravených komponent a kontrola mezer v diffu prošly znovu. Druhý agent po úpravách nenašel blokující chybu v kódu; vizuální kontrolu provedl hlavní agent.

SEO změny popsané níže zůstaly zachované a byly zkontrolovány i ve výsledné stránce. Níže uvedené první designové ověření zachycuje předchozí iteraci.

## Design

Cílem je telefonické objednání návštěvy místního autoservisu. Zachováno logo, grafitový základ, žlutý akcent a pořadí zbývajících sekcí. Unslop prošel rozestupy, barvy, ikony, texty, typografii, kompozici, detaily, obrazový materiál a pohyb.

- Úvod obsahuje místní H1 a telefonní odkaz před obrázkem na mobilu.
- Jedna navigace slouží desktopu i mobilu; zavřené odkazy nejsou v pořadí klávesy Tab. Escape zavře navigaci a vrátí fokus na její tlačítko.
- FAQ používá nativní rozbalovací prvky. Odkazy na telefon a e-mail mají běžné adresy tel: a mailto:.
- Odstraněny záře, pulzování a sekce nedoložených recenzí. Bloky služeb mají věcný obsah a klidnější orámování.
- Původní obrázek je ilustrace, není doložen jako fotografie skutečné provozovny. Nový obrázek nebyl generován.
- Původní mapový iframe obsahoval neověřený identifikátor a souřadnice. Nahrazen odkazem pro plánování trasy na zveřejněnou adresu, bez předstírání ověřeného bodu na mapě.

Použit [Unslop od Damira Sokolovského](https://github.com/heydamir/unslop), licence CC BY 4.0. Globální instalace byla aktualizována přes skill-installer; shoda SKILL.md se staženou verzí ověřena SHA-256. Původní instalace je v dočasné záloze mimo repozitář.

## SEO: ověřené chyby a opravy

| Místo | Původní zjištění | Provedená změna |
| --- | --- | --- |
| index.html | Jazyk en, překlepy AUTO LAKÓ, různé názvy v metadatech | Jazyk cs; sjednocené title, popis a sociální metadata |
| index.html, Hero | Chybějící H1 popisující službu a lokalitu | Jeden H1 Autoservis v Brně-Černovicích |
| index.html | Preferovaná adresa s www odkazovala na přesměrování | Canonical a og:url jsou https://autolauko.cz/ |
| public/sitemap.xml, robots.txt | Sitemap na produkci vrací 404; robots na ni neodkazuje | Sitemap s jedinou skutečnou stránkou a její odkaz v robots.txt |
| index.html | Chybějící data místního autoservisu | AutoRepair JSON-LD se zveřejněným názvem, URL, telefonem, e-mailem a adresou |
| index.html, public/social-autolauko.jpg | Sociální obrázek na cizím úložišti | Lokální veřejná adresa existující ilustrace a její alternativní popis |
| public/CNAME | CNAME byl pouze mimo public, Vite jej automaticky nekopíruje | CNAME součástí produkčního výstupu |
| public/404.html, NotFound | Chybová obrazovka anglicky; žádný vlastní statický soubor pro GitHub Pages | Česká 404 s telefonem a noindex; upravena i klientská obrazovka |
| Texty a FAQ | Nedoložené recenze, certifikace a konkrétní obchodní sliby | Vynechány z vykreslované stránky i strukturovaných dat |

Canonical znamená preferovanou adresu stránky. JSON-LD jsou strojově čitelná data pro vyhledávače; jejich přidání nezaručuje zvláštní zobrazení ve výsledcích. Sitemap uvádí adresy stránek, nikoli jednotlivé kotvy sekcí.

## Živá HTTP kontrola

Ověřeno přímo HTTP požadavky před nasazením změn, 30. 11. 2026:

| Adresa | Odpověď |
| --- | --- |
| https://autolauko.cz/ | 200 |
| https://www.autolauko.cz/ | 301 na https://autolauko.cz/ |
| http://autolauko.cz/ | 301 na https://autolauko.cz/ |
| https://autolauko.cz/robots.txt | 200, procházení povoleno |
| https://autolauko.cz/sitemap.xml | 404; oprava připravena lokálně |
| https://autolauko.cz/neexistujici-stranka-overeni | Skutečná HTTP 404 |

Nové soubory ani metadata dosud na produkci nejsou. Po nasazení ověřit sitemapu, sociální obrázek, obsah vlastní 404 a zachování přesměrování. Lokální Vite preview není důkazem chování GitHub Pages u neexistujících URL.

## Vizuální a funkční kontrola

- Prohlížeč: šířky 360, 390, 768 a 1440 px, bez zjištěného vodorovného přetékání.
- Na 360 px je telefonní akce v úvodu viditelná bez posunu stránky; její výška je 48 px.
- Ověřeno otevření menu, zavření Escape, skrytí po volbě kontaktu, odsazení kontaktu pod hlavičkou a FAQ klávesou mezerník.
- Obrázky se načetly, všechny místní kotvy mají cíl, stránka má jeden H1.
- Kontrast z vypočtených stylů: hlavní text 16,21 : 1, vedlejší text úvodu 7,9 : 1, text primárního tlačítka 12,53 : 1.
- Na vykreslené stránce nejsou CSS animace; zpětná vazba změnou barvy zůstává dostupná. Neproběhlo testování fyzickou čtečkou obrazovky.
- Produkční build, TypeScript a lint změněných komponent prošly. Kompletní lint má tři původní chyby: command.tsx a textarea.tsx (prázdná rozhraní), tailwind.config.ts (require import); soubory nebyly upraveny.
- Build upozorňuje na starší databázi Browserslist. Závislosti nebyly v rámci redesignu aktualizovány.

## Co zbývá doložit

Základní kontakty a obecné kategorie služeb odpovídají původnímu webu. Shoda publikovaných údajů nepotvrzuje jejich skutečnou platnost; majitel musí potvrdit telefon, e-mail, adresu, vjezd do provozovny a aktuální nabídku služeb.

Bez potvrzení nejsou veřejně použity původní zákaznické citace, certifikace pro elektromobily/hybridy, konkrétní dvanáctiměsíční záruka, náhradní vůz, vyzvednutí od STK, konkrétní lhůty oprav, 3D laserové vybavení ani řízené podmínky skladování. Pro návrat recenzí je potřeba doložit jejich pravost a zdroj. Nepřidáno aggregateRating ani smyšlená otevírací doba, ceny nebo souřadnice.

Hlavní obsah nadále vykresluje React v prohlížeči. Přidán základní noscript kontakt; předvykreslování celého obsahu není součástí této změny. Google umí zpracovat JavaScript, samotná tato architektura proto nedokazuje problém s indexací. Skutečné zařazení a vykreslení stránky je potřeba ověřit v Google Search Console po nasazení.

## Metoda a zdroje

Použity dostupné části SEO skillu [OpenSEO SEO Audit](https://openseo.so/docs/skills/seo-audit), kontrola repozitáře, produkčního výstupu, veřejných HTTP odpovědí a prohlížeče. Podle volby uživatele bez připojení OpenSEO: bez dat o hledanosti, pozicích, zpětných odkazech a návštěvnosti. Žádné tvrzení o růstu nebo poklesu návštěvnosti z těchto kontrol neplyne.

Technické podklady: [Google: JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [Google: LocalBusiness data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [Schema.org: AutoRepair](https://schema.org/AutoRepair). Zdrojem původně zveřejněných firemních údajů je [autolauko.cz](https://autolauko.cz/).

Modern Web Guidance: navbar (běžné navigační odkazy bez rolí aplikačního menu), accessibility (nativní prvky, jeden H1, viditelný fokus), motion (statický výchozí stav a zachování barevné zpětné vazby). Po implementaci provedl druhý agent nezávislou kontrolu změn bez blokujícího nálezu.
