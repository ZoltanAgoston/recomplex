# Változásnapló

Verziózás: `fő.al.javítás`. Minden commit üzenete a verzióval kezdődik (`v1.4.3: …`),
és minden alverzió mellé rövid leírás kerül arról, melyik módosítási feladathoz tartozik.
A verzió, az ág és a commit a footerben is látszik.

## v1.20.0 – Román nyelvű változat (/ro/)
- A teljes oldal románul is elérhető a /ro/ útvonalon: főoldal, minden részleg aloldala, Departify és jogi oldal (i18n/ro.json, 438 szöveg, tegező hangnem).
- Nyelvváltóban új tétel: Română (RO); hreflang és sitemap kiegészítve.
- Hamarosan oldal román változata (/ro/), a szezonális üdvözlések és kapcsolók román szövegei (season.js).
- A Departify hivatalos oldalának nincs román változata, ezért a román oldalról az angolra (/en) mutat.

## v1.19.0 – Valódi szárnycsapás: galamb, denevér, méh, szitakötő; lógó denevér, pókháló
- Új oldalnézeti képkockák (szárny fent / lent, közös vásznon, a fejhez igazítva): galamb (Valentin-nap, pünkösd), denevér (Halloween), méh és szitakötő (tavasz, nyár). Eddig rejtve voltak, mert csak rezegtek.
- Halloween: fejjel lefelé lógó denevér összecsukott szárnnyal és sűrű fehér pókháló a kártyák között.

## v1.18.3 – Mobil menü és kapcsolók javítása, ritkább lények
- Mobil menü: saját, tömör (nem üveghatású) panel – az általános üveghatás miatt első nyitáskor szinte átlátszó volt. Finom lenyíló mozgás (átlátszóság nélkül), sötétebb háttér alatta.
- Mobilon a nappal/éjjel kapcsoló nem kicsinyített (a kicsinyítés szétszedte), a hely a logóból jön.
- Ritkább lények: ülő lény kb. 9 mp-enként 60% eséllyel, egyszerre legfeljebb kettő (mobilon egy); repülő kb. 15 mp-enként 45% eséllyel.

## v1.18.2 – Mobil fejléc és lenyíló menü
- A logó szükség esetén zsugorodik, így a szendvicsmenü gomb keskeny (320–360 px) telefonon sem lóg ki; a menügomb keretes, jól látható gomb lett.
- Lenyíló mobil menü: lebegő, lekerekített panel árnyékkal és színes felső sávval, alatta elsötétített háttér (rákattintva bezárul); éjjel is tömör sötét panel, nyitott menünél a hó és a lények nem takarják, az oldal nem görget alatta. A menüpontok elválasztott sorok nyíllal, a szolgáltatások keretes csempék külön szürke sávban, a Kapcsolat kiemelt gomb.

## v1.18.1 – Fejléc elfér az animáció kapcsolóval
- 1024–1279 px között a Kapcsolat gomb csak ikon, kisebb logó (172 px) és menütávolság; mobilon kisebb logó, sűrűbb fejléc és kicsinyített nappal/éjjel gomb, hogy a menügomb is kiférjen, és hogy a nyelvváltó, az animáció kapcsoló és a nappal/éjjel gomb kiférjen.

## v1.18.0 – Animáció kapcsoló, valódi csapkodás, kinövő virágok
- Animáció ki-be kapcsoló a nappal/éjjel gomb mellett: a háttérkép marad, csak a mozgás áll le; a böngésző megjegyzi (élesen is).
- Madarak: lassabb, valódi szárnycsapás (fent/lent képkocka), közben siklás kitárt szárnnyal – siklásnál nincs rezgés, billegés.
- Katica: lassabb, jól látható szárnycsapás repülés közben.
- Galamb, denevér, méh, szitakötő: amíg nincs saját szárnycsapás-képkockájuk, nem jelennek meg (rázkódás helyett).
- Bogarak: egy fajtából egyszerre egy, összesen legfeljebb kettő.
- Virágok (anyák napja, pünkösd, Valentin): nem pottyannak, hanem halványan kinőnek a doboz pereméből, ringanak, majd elhalványulnak; szín-, méret- és formaváltozatok.
- Előkészítve (képek a következő generálásban): fejjel lefelé lógó denevér a kártyák alján, halványuló pókháló a dobozok között, további tulipán- és pünkösdi virágfajták.

## v1.17.1 – Saját éjszakai hátterek (1. adag)
- Tél, karácsony, ősz és tavasz: saját éjszakai kép (hold, csillagok, meleg lámpafények) a sötétített nappali helyett. A többi téma éjszakai képe a következő generálásban.

## v1.17.0 – Valódi szárnycsapás, futó mókus, oldalnézetes katica, aug. 20 / okt. 23 háttér
- Madarak (vörösbegy, cinege, süvöltő): ág nélkül, a doboz tetején állnak; repülés közben valódi szárny fent / lent képkockák váltakoznak. Télen és karácsonykor újra repülnek át a képen.
- Katica: oldalnézetből mászik a doboz tetején; repüléskor kinyitja a fedőszárnyát és csapkod.
- Mókus: négy lábon áll, futás közben összehúzott és kinyújtott fázis váltakozik (valódi szökkenés).
- Sün: két lépésfázis váltakozik a totyogáshoz. Nyuszi: guggoló és ugró fázis.
- Halloween: boszorkány seprűn (egyszerre legfeljebb egy); egyfajta lényből egyszerre legfeljebb kettő.
- Saját háttér: augusztus 20. (Duna, tűzijáték, zászlók, kenyér) és október 23. (Parlament, zászlók, gyertyák).

## v1.16.1 – Élő mozgású sün, nyuszi; élettelen képek kivonva
- Sün: apró, totyogó léptek, ringó test, változó tempó, meg-megáll szimatolni, néha megfordul.
- Nyuszi: valódi szökkenések – guggol, ívben elrugaszkodik, előre dől, puhán érkezik, közben körülnéz.
- Futó képkockák (lako-<név>-f1/-f2) fogadása: ha elkészülnek, lépésenként cserélődnek.
- Az ágon ülő madarak, a felülnézeti katica és a diót tartó mókus addig nem jelennek meg, amíg az ág nélküli, szárnycsapásos, oldalnézetes, futó képkockák el nem készülnek (következő képgenerálás).

## v1.16.0 – Természetes mozgású lények, háttérre érkezés, sapka és csizma
- A repülő lények sima, véletlenszerű (zajból számolt) pályán mozognak, a menetirányba fordulnak; a madár csapkod és siklik, a lepke szárnyat nyit-csuk, néha vitorlázik. Mélység: távol kicsik, a dobozok mögött; közel nagyok, előttük.
- Az ülő lények előbb a háttérképen (a kép szélén) pihennek meg, onnan átrepülnek egy doboz felső peremére, ott üldögélnek (biccent, fordul, ugrik, a katica mászik), majd visszarepülnek a háttérbe – ugyanarra vagy a másik oldalra – és onnan el. Soha nem kerülnek dobozon belülre.
- Mókus és sün: a doboz mögül bukkan fel, végigszalad a tetején, és visszabújik.
- Mikulássapka a dobozok felső sarkára száll, alatta kis csizma lóg és leng; a gömbdísz és a kokárda zsinóron leng.
- Halloween: denevérek, faragott tökök; a boszorkány a következő képgenerálással érkezik.
- Augusztus 20. és október 23.: amíg a saját háttér elkészül, nyári/őszi tartalék háttér.

## v1.15.0 – Valódi fotós lények, levelek, szirmok és új ünnepi hátterek
- 30 valószerű, kivágott lény és tárgy (madarak, lepkék, katica, mókus, sün, nyuszi, tojás, mikulássapka, kokárda, virágok stb.) a kártyákon és repülve (assets/img/season/lako-*.webp), Banana (Gemini) generálással, magenta háttérről kulcsolva.
- A hulló falevelek, szirmok és a húsvéti tojások valódi fotós sprite-ok lettek a rajzolt formák helyett; kevesebb, de nagyobb elem.
- Saját háttérkép: Mikulás, anyák napja, pünkösd, március 15.
- Következik (napi keret miatt ütemezve): augusztus 20., október 23., éjszakai hátterek, oldalképek.

## v1.14.2 – Telefonszám a footerben
- A footer elérhetőségébe bekerült a céges telefonszám (kattintható tel: link).

## v1.14.1 – Nyelvváltó éjjel, menü tördelés
- A nyelvváltó gomb éjszakai nézetben is jól olvasható; a menüpontok nem törnek két sorba hosszabb fordításnál.

## v1.14.0 – Angol, német és spanyol fordítás
- A teljes oldal elérhető angolul (/en/), németül (/de/) és spanyolul (/es/); a magyar marad a gyökérben.
- Nyelvváltó a fejlécben (az aktuális oldal megfelelőjére visz), hreflang és canonical címkék, többnyelvű sitemap.
- Fordítás a kész HTML-en: i18n/<nyelv>.json szótár (kulcs = magyar szöveg), i18n/_marad.json a változatlan nevekhez. Hiányzó fordítás esetén a build listát ír az i18n/_hianyzo.json fájlba.
- A szezonális réteg látogatói szövegei (ünnepi üdvözlet, napkelte/napnyugta, nappal/éjjel kapcsoló) is fordítva; a Departify linkek a hivatalos oldal megfelelő nyelvére mutatnak (németnél angol).

## v1.13.1 – Régiós kártyák: nagyobb fotó
- A fotó saját felső sávot kapott, a fehér átmenet csak az illesztést takarja, így a kép jól látszik és a szöveg is olvasható.

## v1.13.0 – Régiós fotókártyák és új footer
- A „Dunaszeg és a Szigetköz” kártyák valódi fotókat kaptak (Wikimedia Commons, szabad licenc), alul átmenetes fehér szövegmezővel, éjjel is olvashatóan; kártyánként fotós és licenc feltüntetve.
- Footer: a fehér dobozos logó helyett világos RCX jel + ReComplex Kft. szöveges logó; elérhetőség (e-mail, a telefon a megadásakor jelenik meg) és kis cégadat-blokk (Dunaszeg, adószám, cégjegyzékszám). A verzió-jelvények és az „Engineered by” sor megmaradt.

## v1.12.2 – logó éjjel
- Éjszakai nézetben a fejléc logója világos üveglapot kap, hogy olvasható maradjon

## v1.12.1 – görgetés javítása, 3D csak a heróban
- Javítva: az oldal egérrel nem volt görgethető (overflow-x: hidden helyett clip)
- 3D dőlés csak a hero dobozokon; a többi doboz az egér alatt az évszak színében ragyog, éjjel fénycsík söpör rajta

## v1.12.0 – animált nap/hold kapcsoló, egyedi hókristályok
- Animált nappali/éjszakai kapcsoló a fejlécben: a Kell Egy Sofőr / omtg.hu „sky-switch” portja
  (nap → hold, felhők, madár, csillagok), napkelte és napnyugta Dunaszegre, automatikus vagy kézi mód
- Éjszakai váltáskor pislákolva gyúló lámpafény, csillagok, sötétedő háttér; saját éjszakai háttérkép, ha van (bg-*-ejjel.webp)
- Hó: kevesebb, nagyobb, egyedi hókristályok (véletlen dendrit-ágak, nincs két egyforma), forgó-billegő mozgással
- Falevelek és szirmok: kevesebb, nagyobb (a fotós kivágások a következő képgenerálással jönnek)

## v1.11.0 – 3D üvegdobozok, éjjel-nappal nézet, mobil
- A hero és a kártyák képei a kép saját arányában jelennek meg, nincs levágás (képméret build közben, lib/kep.mjs)
- Apple-szerű üveghatás (áttetsző, homályosító háttér) és rétegzett árnyék minden dobozon
- 3D dőlés az egér mozgására, a dőléssel mozduló árnyék és fényfolt (assets/js/ui.js); a hero dobozok lassan lebegnek
- Nappali és éjszakai nézet: automatikus a dunaszegi napkelte és napnyugta szerint, kézi nap/hold gombbal;
  éjjel sötétedő háttérkép, pislákolva gyúló lámpafény, csillagok, sötét üvegdobozok háttérvilágítással és végigsöprő fénycsíkkal
- Mobil: fix oldal vízszintes elcsúszás nélkül, a nagyítás tiltva (iOS-en is)

## v1.10.0 – élő szezonális réteg, ReSauna, ReFuel és reNTer tartalom
- Szezonális élő réteg: kártyákra, gombokra véletlenszerűen telepedő, majd továbbálló lények és tárgyak,
  valamint az oldalon közeledve (a kártyák előtt) és távolodva (mögöttük) átrepülő lények. A képek a következő lépésben jönnek.
- Valószerű tűzijáték szilveszterre és augusztus 20-ra
- Minden esemény saját témát kap (Mikulás, anyák napja, pünkösd, március 15., augusztus 20., október 23. külön)
- ReSauna: egészségi hatások, relax és komfort, szaunaetikett, orvosi figyelmeztetéssel
- ReFuel: beszélgetős, zenés találkozóhely, pihenő kerékpárosoknak és motorosoknak
- reNTer: bérelhető terek kezdő vállalkozásoknak és mikro startupoknak, elektromos kerékpár bérlés
- Dunaszeg és a Szigetköz látnivalói a ReFuel és a reNTer oldalon (ellenőrzött helyek)

## v1.9.0 – realisztikus szezonális réteg
- Fotórealisztikus, generált háttérképek minden évszakhoz és ünnephez (tél, tavasz, nyár, ősz,
  karácsony/Mikulás, szilveszter, Valentin-nap, húsvét, nemzeti ünnepek, halloween)
- A kép a két szélen teljes színben látszik, középen áttetsző fátyol tartja olvashatóan a tartalmat; lassú közelítő mozgás
- Valószerű animáció: puha, életlen szélű hópelyhek, bokeh fények, szirmok, erezett falevelek, arany csillámpor
- A rajzfilmes SVG minták és dobozdíszek megszűntek (a kivágott, valószerű díszek a következő lépésben jönnek)

## v1.8.1 – mikulássapka
- Nagyobb, jobban látható mikulássapka a dobozokon

## v1.8.0 – igényesebb szezonális design
- Halvány, lassan sodródó háttérminták évszakonként és ünnepenként (hópelyhek, virágok, napok és hullámok, juharlevelek, karácsonyi díszek, tojások, szívek, kokárda, tökök)
- Kis grafikák a dobozokon: hósapka, mikulássapka, magyalág, virágág, nap, falevelek, tojások, szív, csillag, kokárda, tök
- Szezonhoz igazított színvilág (felső sáv, fejléc, kiemelt szövegek, hero, footer)
- Új animációk: kristály hópelyhek mélységgel, billegő szirmok és levelek, napsugarak, konfetti, szívek, tojások, denevérek
- Teszt: ?tema=mikulas (stb.) paraméterrel közvetlenül előnézhető

## v1.7.1 – váltópanel javítása
- A szezonális váltópanel a fejléc fölé kerül, így teljesen látszik

## v1.7.0 – szezonális és ünnepi design réteg
- Évszak réteg (tél, tavasz, nyár, ősz): színsáv, finom háttérfátyol, animáció (havazás, szirmok, napfény, falevelek)
- Ünnepi réteg 1 hét előfutással: újév, Valentin-nap, márc. 15., húsvét, anyák napja, pünkösd, aug. 20., okt. 23., halloween, Mikulás, karácsony
- Lebegő váltógomb a teszt oldalon (évszak, esemény, animáció be/ki)

## v1.6.0 – Rólunk: csapat, bevezetés alatti státuszok, Departify indulás
- Rólunk szekció: Ágoston Zoltán (tulajdonos, ügyvezető; Departify társfejlesztő) és Valentin Buibar (Departify alapító, vezető fejlesztő)
- Szolgáltatások finoman „bevezetés alatt” jelöléssel
- Departify: „Hamarosan indul, a bevezetés várhatóan január végén kezdődik”; csapat blokk az aloldalon

## v1.5.2 – ReMovePain kártyák és közösségi linkek
- Új stat-kártyák: MSc, Győr, rendelési napok és idő, online foglalás
- Facebook, Instagram és WhatsApp ikonok a hero és a kapcsolat kártya alatt; kattintható telefon és e-mail

## v1.5.1 – footer visszaállítása
- A korábbi, színes VERSION / BRANCH / COMMIT jelvényes footer visszaállítva (a felhasználó kérésére)
- Engineered by Ágoston Zoltán · OMTG

## v1.5.0 – többnyelvű Hamarosan oldal
- recomplex.hu Hamarosan oldal magyarul (/), angolul (/en/), németül (/de/) és spanyolul (/es/)
- Nyelvválasztó, hreflang, sitemap; a Departify kártya a departify.app nyelvi oldalára mutat

## v1.4.3 – verziózás és footer
- Verzió, ág és commit kis betűkkel a footerben (a Hamarosan oldalon is)
- Webfejlesztő feltüntetése: Ágoston Zoltán · OMTG
- CHANGELOG és verziózási szabály

## v1.4.2 – Departify aloldal
- A hivatalos departify.app/hu tartalmának rövidített átvétele, hivatkozással

## v1.4.1 – ReActive kártyák
- Bérletes, személyzet nélküli, automatizált szekrényes edzőterem kártyái

## v1.4.0 – teszt és éles környezet
- Access kódos belépő a teszt oldalra (middleware.js)
- Hamarosan oldal a recomplex.hu-ra (`node build.mjs --coming-soon`)

## v1.3.1 és korábbi
- Lásd a git előzményeket.
