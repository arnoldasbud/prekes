# Prekių rūšiuotojas

Rikiuok prekes lentynose – 3 vienodos dingsta (Goods Sort / Skewer Jam mechanika, Autobusų spūsties meniu ir lygių sistema).

- Pirmas sezonas – 1000 lygių, etapais po 95. Etape: 1–5 lygiai apšilimas, tada kas 10 lygių nauja kliūtis (6 – užraktas, 16 – užsakymai, 26 – konvejeris, 36 – užšalusios prekės, 46 – gendančios prekės, 56 – kylančios lentynos, 66 – paslėptos prekės, 76 – tamsus sluoksnis, 86 – siauros lentynos), kiekvieno 10 lygių bloko gale – bosas, 95-as – etapo bosas. Po to sunkumas vėl prasideda nuo lengviausio, tik kiekvienas etapas šiek tiek sunkesnis.
- Antras sezonas – nuo 1001 lygio (iki 9999), dešimtimis. Tema keičiasi kas 10 lygių, o dešimties ritmas toks: trumpas lygis, keli ilgesni, 5-as – ⚡ sprintas (mažai laiko) arba 🧠 galvosūkis (ribotas ėjimų skaičius be laiko), atokvėpis, 9-as – bosas, 10-as – 🎁 prizinis (45 s, pralaimėti negalima). 1001–1060 kas dešimtį ateina nauja kliūtis, nuo 1061 kiekviena dešimtis turi savo kliūčių porą (54 poros, iki 1600 nė viena nesikartoja), vėliau – trejetus. Lygio ilgis ribojamas: paprastas – iki 55 ėjimų, bosas – iki 70.
- Antro sezono kliūtys: skyriai (lentyna priima tik savo skyriaus prekes), katinas (guli ant lentynos ir kas kelis ėjimus peršoka kitur), žaliuzės (pakyla sudėjus 1–3 trejetus lentynoje su tokiu pat mygtuku), dingusi elektra (lenta tamsi, pirštas pašviečia), pristatymas (dalį prekių furgonas atveža vėliau), džokeris (tinka vietoj bet kurios prekės).
- 238 skirtingos prekės (178 + 60 antro sezono); lygyje kiekviena prekė būna tik vienu trejetu (jokių pasikartojimų).
- Kliūtys: užrakinta lentyna (atsirakina po N trejetų), pirkėjų eilė (aptarnaujamas tik pirmas pirkėjas – kitų pirkėjų prekės neišsivalo, kol neateis jų eilė; tokiuose lygiuose vietoj laikmačio ribotas ėjimų skaičius, o už likusius ėjimus – arbatpinigiai), konvejeris, užšalusios prekės, gendančios prekės (su laikmačiu; sugedusias reikia išmesti), kylančios lentynos, paslėptos prekės, tamsus galinis sluoksnis, siauros lentynos.
- Kalėdų renginys „Advento kalendorius“: gruodžio 1–24 d. kasdien atsidaro naujos durelės su kalėdiniu lygiu ir dovana (renginys tęsiasi iki sausio 6 d.; nuo lapkričio 15 d. galima išbandyti pirmąsias dureles).
- Kombo (trejetai kas ≤ 6 s) duoda monetų, pergalių serija – papildomo laiko (užsakymų lygiuose – papildomų ėjimų), kas 5 nauji lygiai – skrynia su pagalbomis.
- Prekių kolekcija: kiekviena pirmą kartą išvalyta prekė patenka į albumą (178 prekės + 60 antro sezono + 22 kalėdinės), už pilną grupę – 100 monetų.
- Lygių žemėlapis, dienos iššūkis, pasiekimai, vibracija (Android).
- Kiekvienas lygis kuriamas nuo sprendimo atgal, todėl visada išsprendžiamas. Antro sezono lygis dar ir patikrinamas: žinomas sprendimas sužaidžiamas su visomis kliūtimis prieš parodant lentą. Kurį iš kelių to paties lygio variantų rodyti, iš anksto įrašyta eilutėje `PICK` (po ženklą lygiui nuo 1001), kad sunkumas atitiktų vietą dešimtyje; pakeitus antro sezono kūrimo taisykles, `PICK` reikia parinkti iš naujo.

**Netyčinis uždarymas.** Nebaigtas lygis išsaugomas po kiekvieno ėjimo – jei žaidimas užsidaro, pagrindiniame meniu spausk „▶ Tęsti“. Android „atgal“ braukimas nuo ekrano krašto žaidžiant atidaro pauzę, o atidarytame lange jį uždaro; pagrindiniame meniu išeinama tik antru braukimu iš eilės.

**Progreso kopija.** Progresas saugomas tik telefono naršyklėje, todėl nustatymuose („💾 Progreso kopija“) jį galima nusiųsti sau kaip tekstą su kodu ir vėliau iš jo viską atkurti – taip pat ir kitame telefone. Prieš atkuriant parodoma, kas yra dabar ir kas kopijoje, o po atkūrimo galima grąžinti, kas buvo. Kodo formatas `#prekes1#…#` bendras visiems žaidimams ir aprašytas `index.html` prie „PROGRESO KOPIJA KODU“.

Žaidimas – vienas `index.html` failas. Keičiant žaidimą padidink `VERSION` faile `index.html` ir `version.json` – įdiegtas žaidimas pasiūlys atnaujinti.

Testo režimo slaptažodis: `prekes`.
