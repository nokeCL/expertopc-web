import { release061Copy } from './gridmate-beta-061.mjs';
import { playerRelease071 } from './gridmate-beta-071.mjs';
import { release080Copy } from './gridmate-beta-080.mjs';
import {gridmateStory} from './gridmate-story.mjs';
import {donationCopy} from './donation-copy.mjs';
import {release010Copy} from './gridmate-release-010.mjs';
import {release011Copy} from './gridmate-release-011.mjs';

export const languages = [
  { code: "en", dir: "ltr" }, { code: "es", dir: "ltr" },
  { code: "pt", dir: "ltr" }, { code: "fr", dir: "ltr" },
  { code: "de", dir: "ltr" }, { code: "it", dir: "ltr" },
  { code: "hr", dir: "ltr" }, { code: "pl", dir: "ltr" },
  { code: "cs", dir: "ltr" }, { code: "nl", dir: "ltr" },
  { code: "tr", dir: "ltr" }, { code: "ru", dir: "ltr" },
  { code: "uk", dir: "ltr" }, { code: "ar", dir: "rtl" },
  { code: "hi", dir: "ltr" }, { code: "zh", dir: "ltr" },
  { code: "ja", dir: "ltr" }, { code: "ko", dir: "ltr" },
];

export const translations = {
  en: {
    metaTitle: "Noke Games — Games with a reason to exist",
    metaDescription: "Noke Games is an independent Chilean studio creating playable prototypes with identity, clarity, and a reason to exist.",
    brandHomeAria: "Noke Games, home", languageLabel: "Language", languageAria: "Select language",
    headerNote: "Independent studio · Chile", heroEyebrow: "SMALL STUDIO, LIVING PROTOTYPES",
    heroTitle: "We play with ideas until they become games.",
    heroLede: "Noke Games is an independent Chilean studio creating small, clear games with character: first they feel good, then they grow.",
    heroStatus: "Building our first catalog in public", objectIdeas: "Ideas", objectGame: "Play", objectCommunity: "Community",
    projectEyebrow: "IN DEVELOPMENT", projectTitle: "Our projects.",
    projectIntro: "Every project shows its real stage, what changed, and the next important milestone.",
    projectStatus: "In active development",
    projectCopy: "A fast, multilingual, distraction-free chess experience designed for clear play on any device.",
    projectLink: "Discover GridMate Chess", fwdTagline: "Command beyond the front line.",
    fwdCopy: "Tactical specialist management and autonomous raids where preparation and consequences matter.",
    fwdLink: "Discover FWD OPERATORS", principlesEyebrow: "HOW WE CREATE", principlesTitle: "Experience comes first.",
    gameplayTitle: "Gameplay first", gameplayCopy: "Every decision begins with how playing feels, not an endless list of features.",
    globalTitle: "Global from day one", globalCopy: "Accessibility, multiple languages, and multiple devices are part of the foundation.",
    clarityTitle: "Without the noise", clarityCopy: "Honest design, clear systems, and no unfair advantage for paying.",
    copyright: "© 2026 NokeGamesCL. All rights reserved.",
  },
  es: {
    metaTitle: "Noke Games — Juegos con una razón para existir",
    metaDescription: "Noke Games es un estudio independiente chileno que crea prototipos jugables con identidad, claridad y una razón para existir.",
    brandHomeAria: "Noke Games, inicio", languageLabel: "Idioma", languageAria: "Seleccionar idioma",
    headerNote: "Estudio independiente · Chile", heroEyebrow: "PEQUEÑO ESTUDIO, PROTOTIPOS VIVOS",
    heroTitle: "Jugamos con ideas hasta que se vuelven partidas.",
    heroLede: "Noke Games es un estudio independiente chileno que crea juegos pequeños, claros y con carácter: primero se sienten bien, después crecen.",
    heroStatus: "Construyendo nuestro primer catálogo en público", objectIdeas: "Ideas", objectGame: "Juego", objectCommunity: "Comunidad",
    projectEyebrow: "EN DESARROLLO", projectTitle: "Nuestros proyectos.",
    projectIntro: "Mostramos cada proyecto con su etapa real, lo que cambió y el siguiente hito importante.",
    projectStatus: "En desarrollo activo",
    projectCopy: "Una experiencia de ajedrez rápida, multilingüe y sin distracciones, diseñada para jugar con claridad desde cualquier dispositivo.",
    projectLink: "Conocer GridMate Chess", fwdTagline: "Manda más allá del frente.",
    fwdCopy: "Gestión táctica de especialistas e incursiones autónomas donde la preparación y las consecuencias importan.",
    fwdLink: "Conocer FWD OPERATORS", principlesEyebrow: "CÓMO CREAMOS", principlesTitle: "Primero la experiencia.",
    gameplayTitle: "Jugabilidad primero", gameplayCopy: "Cada decisión parte de cómo se siente jugar, no de una lista interminable de funciones.",
    globalTitle: "Global desde el inicio", globalCopy: "Accesibilidad, múltiples idiomas y dispositivos forman parte de la base.",
    clarityTitle: "Sin ruido", clarityCopy: "Diseño honesto, sistemas claros y ninguna ventaja injusta por pagar.",
    copyright: "© 2026 NokeGamesCL. Todos los derechos reservados.",
  },
  pt: {
    metaTitle: "Noke Games — Jogos feitos com intenção",
    metaDescription: "Noke Games é um estúdio independente chileno que cria experiências claras e cuidadosas para conectar pessoas.",
    brandHomeAria: "Noke Games, início", languageLabel: "Idioma", languageAria: "Selecionar idioma",
    headerNote: "Estúdio independente · Chile", heroEyebrow: "ESTÚDIO PEQUENO, GRANDES JOGOS",
    heroTitle: "Jogos feitos com intenção.",
    heroLede: "Noke Games é um estúdio independente chileno que cria experiências claras e cuidadosas para conectar pessoas, uma partida por vez.",
    heroStatus: "Construindo nosso primeiro catálogo", objectIdeas: "Ideias", objectGame: "Jogo", objectCommunity: "Comunidade",
    projectEyebrow: "EM DESENVOLVIMENTO", projectTitle: "Nossos projetos.",
    projectIntro: "Criamos em público, testamos cedo e deixamos a experiência definir o ritmo.",
    projectStatus: "Em desenvolvimento ativo",
    projectCopy: "Uma experiência de xadrez rápida, multilíngue e sem distrações, criada para jogar com clareza em qualquer dispositivo.",
    projectLink: "Conhecer GridMate Chess", fwdTagline: "Comande além da linha de frente.",
    fwdCopy: "Gestão tática de especialistas e incursões autônomas em que preparação e consequências importam.",
    fwdLink: "Conhecer FWD OPERATORS", principlesEyebrow: "COMO CRIAMOS", principlesTitle: "A experiência vem primeiro.",
    gameplayTitle: "Jogabilidade primeiro", gameplayCopy: "Cada decisão começa em como é jogar, não em uma lista interminável de recursos.",
    globalTitle: "Global desde o início", globalCopy: "Acessibilidade, vários idiomas e dispositivos fazem parte da base.",
    clarityTitle: "Sem ruído", clarityCopy: "Design honesto, sistemas claros e nenhuma vantagem injusta por pagar.",
    copyright: "© 2026 NokeGamesCL. Todos os direitos reservados.",
  },
  fr: {
    metaTitle: "Noke Games — Des jeux conçus avec intention",
    metaDescription: "Noke Games est un studio indépendant chilien qui crée des expériences claires et soignées pour rapprocher les joueurs.",
    brandHomeAria: "Noke Games, accueil", languageLabel: "Langue", languageAria: "Choisir la langue",
    headerNote: "Studio indépendant · Chili", heroEyebrow: "PETIT STUDIO, GRANDES PARTIES",
    heroTitle: "Des jeux conçus avec intention.",
    heroLede: "Noke Games est un studio indépendant chilien qui crée des expériences claires et soignées pour rapprocher les joueurs, une partie à la fois.",
    heroStatus: "Nous construisons notre premier catalogue", objectIdeas: "Idées", objectGame: "Jeu", objectCommunity: "Communauté",
    projectEyebrow: "EN DÉVELOPPEMENT", projectTitle: "Nos projets.",
    projectIntro: "Nous créons en public, testons tôt et laissons l’expérience donner le rythme.",
    projectStatus: "En développement actif",
    projectCopy: "Une expérience d’échecs rapide, multilingue et sans distraction, pensée pour jouer clairement sur tout appareil.",
    projectLink: "Découvrir GridMate Chess", fwdTagline: "Commandez au-delà du front.",
    fwdCopy: "Gestion tactique de spécialistes et raids autonomes où préparation et conséquences comptent.",
    fwdLink: "Découvrir FWD OPERATORS", principlesEyebrow: "NOTRE FAÇON DE CRÉER", principlesTitle: "L’expérience avant tout.",
    gameplayTitle: "Le gameplay d’abord", gameplayCopy: "Chaque décision part du ressenti de jeu, pas d’une liste infinie de fonctions.",
    globalTitle: "Mondial dès le départ", globalCopy: "Accessibilité, plusieurs langues et appareils font partie des fondations.",
    clarityTitle: "Sans bruit", clarityCopy: "Un design honnête, des systèmes clairs et aucun avantage injuste lié au paiement.",
    copyright: "© 2026 NokeGamesCL. Tous droits réservés.",
  },
  de: {
    metaTitle: "Noke Games — Spiele mit klarer Absicht",
    metaDescription: "Noke Games ist ein unabhängiges chilenisches Studio für klare, sorgfältige Spielerlebnisse, die Menschen verbinden.",
    brandHomeAria: "Noke Games, Startseite", languageLabel: "Sprache", languageAria: "Sprache auswählen",
    headerNote: "Unabhängiges Studio · Chile", heroEyebrow: "KLEINES STUDIO, GROSSE SPIELE",
    heroTitle: "Spiele mit klarer Absicht.",
    heroLede: "Noke Games ist ein unabhängiges chilenisches Studio für klare, sorgfältige Spielerlebnisse, die Menschen verbinden – Partie für Partie.",
    heroStatus: "Wir bauen unseren ersten Katalog", objectIdeas: "Ideen", objectGame: "Spiel", objectCommunity: "Community",
    projectEyebrow: "IN ENTWICKLUNG", projectTitle: "Unsere Projekte.",
    projectIntro: "Wir entwickeln öffentlich, testen früh und lassen das Erlebnis das Tempo bestimmen.",
    projectStatus: "In aktiver Entwicklung",
    projectCopy: "Ein schnelles, mehrsprachiges und ablenkungsfreies Schacherlebnis für klares Spielen auf jedem Gerät.",
    projectLink: "GridMate Chess entdecken", fwdTagline: "Führe jenseits der Front.",
    fwdCopy: "Taktisches Spezialisten-Management und autonome Raids, bei denen Vorbereitung und Folgen zählen.",
    fwdLink: "FWD OPERATORS entdecken", principlesEyebrow: "WIE WIR ENTWICKELN", principlesTitle: "Das Erlebnis zuerst.",
    gameplayTitle: "Gameplay zuerst", gameplayCopy: "Jede Entscheidung beginnt mit dem Spielgefühl, nicht mit einer endlosen Funktionsliste.",
    globalTitle: "Von Anfang an global", globalCopy: "Barrierefreiheit, mehrere Sprachen und Geräte gehören zum Fundament.",
    clarityTitle: "Ohne Lärm", clarityCopy: "Ehrliches Design, klare Systeme und kein unfairer Vorteil durch Bezahlen.",
    copyright: "© 2026 NokeGamesCL. Alle Rechte vorbehalten.",
  },
  it: {
    metaTitle: "Noke Games — Giochi creati con intenzione",
    metaDescription: "Noke Games è uno studio indipendente cileno che crea esperienze chiare e curate per connettere le persone.",
    brandHomeAria: "Noke Games, home", languageLabel: "Lingua", languageAria: "Seleziona lingua",
    headerNote: "Studio indipendente · Cile", heroEyebrow: "PICCOLO STUDIO, GRANDI PARTITE",
    heroTitle: "Giochi creati con intenzione.",
    heroLede: "Noke Games è uno studio indipendente cileno che crea esperienze chiare e curate per connettere le persone, una partita alla volta.",
    heroStatus: "Stiamo costruendo il nostro primo catalogo", objectIdeas: "Idee", objectGame: "Gioco", objectCommunity: "Comunità",
    projectEyebrow: "IN SVILUPPO", projectTitle: "I nostri progetti.",
    projectIntro: "Creiamo in pubblico, testiamo presto e lasciamo che l’esperienza detti il ritmo.",
    projectStatus: "In sviluppo attivo",
    projectCopy: "Un’esperienza di scacchi veloce, multilingue e senza distrazioni, pensata per giocare con chiarezza su ogni dispositivo.",
    projectLink: "Scopri GridMate Chess", fwdTagline: "Comanda oltre la linea del fronte.",
    fwdCopy: "Gestione tattica di specialisti e incursioni autonome in cui preparazione e conseguenze contano.",
    fwdLink: "Scopri FWD OPERATORS", principlesEyebrow: "COME CREIAMO", principlesTitle: "Prima l’esperienza.",
    gameplayTitle: "Prima il gameplay", gameplayCopy: "Ogni decisione parte da come ci si sente giocando, non da una lista infinita di funzioni.",
    globalTitle: "Globale fin dall’inizio", globalCopy: "Accessibilità, più lingue e dispositivi fanno parte delle fondamenta.",
    clarityTitle: "Senza rumore", clarityCopy: "Design onesto, sistemi chiari e nessun vantaggio ingiusto a pagamento.",
    copyright: "© 2026 NokeGamesCL. Tutti i diritti riservati.",
  },
  hr: {
    metaTitle: "Noke Games — Igre stvorene s namjerom",
    metaDescription: "Noke Games je neovisni čileanski studio koji stvara jasna i pažljivo oblikovana iskustva koja povezuju ljude.",
    brandHomeAria: "Noke Games, početna", languageLabel: "Jezik", languageAria: "Odaberi jezik",
    headerNote: "Neovisni studio · Čile", heroEyebrow: "MALI STUDIO, VELIKE PARTIJE",
    heroTitle: "Igre stvorene s namjerom.",
    heroLede: "Noke Games je neovisni čileanski studio koji stvara jasna i pažljivo oblikovana iskustva koja povezuju ljude, jednu partiju za drugom.",
    heroStatus: "Gradimo svoj prvi katalog", objectIdeas: "Ideje", objectGame: "Igra", objectCommunity: "Zajednica",
    projectEyebrow: "U RAZVOJU", projectTitle: "Naši projekti.",
    projectIntro: "Razvijamo javno, rano testiramo i dopuštamo iskustvu da odredi tempo.",
    projectStatus: "U aktivnom razvoju",
    projectCopy: "Brzo, višejezično šahovsko iskustvo bez ometanja, stvoreno za jasno igranje na svakom uređaju.",
    projectLink: "Upoznaj GridMate Chess", fwdTagline: "Zapovijedaj iza prve crte.",
    fwdCopy: "Taktičko upravljanje stručnjacima i autonomni prepadi u kojima su priprema i posljedice važne.",
    fwdLink: "Upoznaj FWD OPERATORS", principlesEyebrow: "KAKO STVARAMO", principlesTitle: "Iskustvo je na prvom mjestu.",
    gameplayTitle: "Prvo igrivost", gameplayCopy: "Svaka odluka počinje osjećajem igranja, a ne beskrajnim popisom značajki.",
    globalTitle: "Globalno od početka", globalCopy: "Pristupačnost, više jezika i uređaja dio su temelja.",
    clarityTitle: "Bez buke", clarityCopy: "Pošten dizajn, jasni sustavi i bez nepravedne prednosti za plaćanje.",
    copyright: "© 2026 NokeGamesCL. Sva prava pridržana.",
  },
  pl: {
    metaTitle: "Noke Games — Gry tworzone z zamysłem",
    metaDescription: "Noke Games to niezależne chilijskie studio tworzące przejrzyste i dopracowane doświadczenia, które łączą ludzi.",
    brandHomeAria: "Noke Games, strona główna", languageLabel: "Język", languageAria: "Wybierz język",
    headerNote: "Niezależne studio · Chile", heroEyebrow: "MAŁE STUDIO, WIELKIE PARTIE",
    heroTitle: "Gry tworzone z zamysłem.",
    heroLede: "Noke Games to niezależne chilijskie studio tworzące przejrzyste i dopracowane doświadczenia, które łączą ludzi, partia po partii.",
    heroStatus: "Budujemy nasz pierwszy katalog", objectIdeas: "Pomysły", objectGame: "Gra", objectCommunity: "Społeczność",
    projectEyebrow: "W PRODUKCJI", projectTitle: "Nasze projekty.",
    projectIntro: "Tworzymy publicznie, wcześnie testujemy i pozwalamy doświadczeniu wyznaczać tempo.",
    projectStatus: "W aktywnym rozwoju",
    projectCopy: "Szybkie, wielojęzyczne szachy bez rozpraszania, zaprojektowane do przejrzystej gry na każdym urządzeniu.",
    projectLink: "Poznaj GridMate Chess", fwdTagline: "Dowodź poza linią frontu.",
    fwdCopy: "Taktyczne zarządzanie specjalistami i autonomiczne rajdy, w których liczą się przygotowanie i konsekwencje.",
    fwdLink: "Poznaj FWD OPERATORS", principlesEyebrow: "JAK TWORZYMY", principlesTitle: "Najpierw doświadczenie.",
    gameplayTitle: "Najpierw grywalność", gameplayCopy: "Każda decyzja zaczyna się od odczuć z gry, a nie od nieskończonej listy funkcji.",
    globalTitle: "Globalnie od początku", globalCopy: "Dostępność, wiele języków i urządzeń są częścią fundamentu.",
    clarityTitle: "Bez szumu", clarityCopy: "Uczciwy projekt, jasne systemy i brak niesprawiedliwej przewagi za pieniądze.",
    copyright: "© 2026 NokeGamesCL. Wszelkie prawa zastrzeżone.",
  },
  cs: {
    metaTitle: "Noke Games — Hry tvořené se záměrem",
    metaDescription: "Noke Games je nezávislé chilské studio vytvářející jasné a propracované zážitky, které spojují lidi.",
    brandHomeAria: "Noke Games, domů", languageLabel: "Jazyk", languageAria: "Vybrat jazyk",
    headerNote: "Nezávislé studio · Chile", heroEyebrow: "MALÉ STUDIO, VELKÉ PARTIE",
    heroTitle: "Hry tvořené se záměrem.",
    heroLede: "Noke Games je nezávislé chilské studio vytvářející jasné a propracované zážitky, které spojují lidi, jednu partii za druhou.",
    heroStatus: "Budujeme náš první katalog", objectIdeas: "Nápady", objectGame: "Hra", objectCommunity: "Komunita",
    projectEyebrow: "VE VÝVOJI", projectTitle: "Naše projekty.",
    projectIntro: "Tvoříme veřejně, testujeme brzy a necháváme zážitek určovat tempo.",
    projectStatus: "V aktivním vývoji",
    projectCopy: "Rychlý, vícejazyčný šachový zážitek bez rušení, navržený pro přehlednou hru na každém zařízení.",
    projectLink: "Poznat GridMate Chess", fwdTagline: "Velte za frontovou linií.",
    fwdCopy: "Taktická správa specialistů a autonomní nájezdy, kde záleží na přípravě a následcích.",
    fwdLink: "Poznat FWD OPERATORS", principlesEyebrow: "JAK TVOŘÍME", principlesTitle: "Zážitek je na prvním místě.",
    gameplayTitle: "Nejdřív hratelnost", gameplayCopy: "Každé rozhodnutí začíná pocitem ze hry, ne nekonečným seznamem funkcí.",
    globalTitle: "Globální od začátku", globalCopy: "Přístupnost, více jazyků a zařízení jsou součástí základu.",
    clarityTitle: "Bez šumu", clarityCopy: "Poctivý design, jasné systémy a žádná nespravedlivá výhoda za placení.",
    copyright: "© 2026 NokeGamesCL. Všechna práva vyhrazena.",
  },
  nl: {
    metaTitle: "Noke Games — Games met aandacht gemaakt",
    metaDescription: "Noke Games is een onafhankelijke Chileense studio die heldere, zorgvuldige ervaringen maakt die mensen verbinden.",
    brandHomeAria: "Noke Games, start", languageLabel: "Taal", languageAria: "Taal selecteren",
    headerNote: "Onafhankelijke studio · Chili", heroEyebrow: "KLEINE STUDIO, GROTE PARTIJEN",
    heroTitle: "Games met aandacht gemaakt.",
    heroLede: "Noke Games is een onafhankelijke Chileense studio die heldere, zorgvuldige ervaringen maakt die mensen verbinden, één partij tegelijk.",
    heroStatus: "We bouwen aan onze eerste catalogus", objectIdeas: "Ideeën", objectGame: "Spel", objectCommunity: "Community",
    projectEyebrow: "IN ONTWIKKELING", projectTitle: "Onze projecten.",
    projectIntro: "We bouwen in het openbaar, testen vroeg en laten de ervaring het tempo bepalen.",
    projectStatus: "Actief in ontwikkeling",
    projectCopy: "Een snelle, meertalige schaakervaring zonder afleiding, ontworpen voor helder spel op elk apparaat.",
    projectLink: "Ontdek GridMate Chess", fwdTagline: "Geef leiding voorbij het front.",
    fwdCopy: "Tactisch specialistenbeheer en autonome raids waarin voorbereiding en gevolgen tellen.",
    fwdLink: "Ontdek FWD OPERATORS", principlesEyebrow: "HOE WE MAKEN", principlesTitle: "De ervaring eerst.",
    gameplayTitle: "Gameplay eerst", gameplayCopy: "Elke beslissing begint bij hoe spelen voelt, niet bij een eindeloze functielijst.",
    globalTitle: "Vanaf het begin wereldwijd", globalCopy: "Toegankelijkheid, meerdere talen en apparaten horen bij de basis.",
    clarityTitle: "Zonder ruis", clarityCopy: "Eerlijk ontwerp, duidelijke systemen en geen oneerlijk voordeel door te betalen.",
    copyright: "© 2026 NokeGamesCL. Alle rechten voorbehouden.",
  },
  tr: {
    metaTitle: "Noke Games — Amaçla yapılan oyunlar",
    metaDescription: "Noke Games, insanları buluşturan sade ve özenli deneyimler üreten bağımsız bir Şili stüdyosudur.",
    brandHomeAria: "Noke Games, ana sayfa", languageLabel: "Dil", languageAria: "Dil seç",
    headerNote: "Bağımsız stüdyo · Şili", heroEyebrow: "KÜÇÜK STÜDYO, BÜYÜK OYUNLAR",
    heroTitle: "Amaçla yapılan oyunlar.",
    heroLede: "Noke Games, insanları her seferinde bir oyunla buluşturan sade ve özenli deneyimler üreten bağımsız bir Şili stüdyosudur.",
    heroStatus: "İlk kataloğumuzu oluşturuyoruz", objectIdeas: "Fikirler", objectGame: "Oyun", objectCommunity: "Topluluk",
    projectEyebrow: "GELİŞTİRİLİYOR", projectTitle: "Projelerimiz.",
    projectIntro: "Açık geliştiriyor, erken test ediyor ve temponun deneyim tarafından belirlenmesine izin veriyoruz.",
    projectStatus: "Aktif geliştirme aşamasında",
    projectCopy: "Her cihazda net oyun için tasarlanmış hızlı, çok dilli ve dikkat dağıtmayan bir satranç deneyimi.",
    projectLink: "GridMate Chess’i keşfet", fwdTagline: "Cephenin ötesinden komuta et.",
    fwdCopy: "Hazırlığın ve sonuçların önemli olduğu taktik uzman yönetimi ve otonom baskınlar.",
    fwdLink: "FWD OPERATORS’ı keşfet", principlesEyebrow: "NASIL ÜRETİYORUZ", principlesTitle: "Önce deneyim.",
    gameplayTitle: "Önce oynanış", gameplayCopy: "Her karar, sonsuz bir özellik listesinden değil, oynamanın nasıl hissettirdiğinden başlar.",
    globalTitle: "İlk günden küresel", globalCopy: "Erişilebilirlik, çoklu dil ve cihaz desteği temelin parçasıdır.",
    clarityTitle: "Gürültüsüz", clarityCopy: "Dürüst tasarım, net sistemler ve ödeme karşılığı haksız avantaj yok.",
    copyright: "© 2026 NokeGamesCL. Tüm hakları saklıdır.",
  },
  ru: {
    metaTitle: "Noke Games — Игры, созданные осознанно",
    metaDescription: "Noke Games — независимая чилийская студия, создающая ясные и продуманные игры, объединяющие людей.",
    brandHomeAria: "Noke Games, главная", languageLabel: "Язык", languageAria: "Выбрать язык",
    headerNote: "Независимая студия · Чили", heroEyebrow: "МАЛЕНЬКАЯ СТУДИЯ, БОЛЬШИЕ ИГРЫ",
    heroTitle: "Игры, созданные осознанно.",
    heroLede: "Noke Games — независимая чилийская студия, создающая ясные и продуманные игры, которые объединяют людей, партия за партией.",
    heroStatus: "Создаём наш первый каталог", objectIdeas: "Идеи", objectGame: "Игра", objectCommunity: "Сообщество",
    projectEyebrow: "В РАЗРАБОТКЕ", projectTitle: "Наши проекты.",
    projectIntro: "Мы разрабатываем открыто, тестируем рано и позволяем опыту задавать темп.",
    projectStatus: "Активно разрабатывается",
    projectCopy: "Быстрые многоязычные шахматы без отвлечений для понятной игры на любом устройстве.",
    projectLink: "Открыть GridMate Chess", fwdTagline: "Командуйте за линией фронта.",
    fwdCopy: "Тактическое управление специалистами и автономные рейды, где важны подготовка и последствия.",
    fwdLink: "Открыть FWD OPERATORS", principlesEyebrow: "КАК МЫ СОЗДАЁМ", principlesTitle: "Сначала впечатления.",
    gameplayTitle: "Сначала игровой процесс", gameplayCopy: "Каждое решение начинается с ощущений от игры, а не с бесконечного списка функций.",
    globalTitle: "Глобально с первого дня", globalCopy: "Доступность, несколько языков и устройств заложены в основу.",
    clarityTitle: "Без лишнего шума", clarityCopy: "Честный дизайн, понятные системы и никаких платных преимуществ.",
    copyright: "© 2026 NokeGamesCL. Все права защищены.",
  },
  uk: {
    metaTitle: "Noke Games — Ігри, створені свідомо",
    metaDescription: "Noke Games — незалежна чилійська студія, що створює зрозумілі й продумані ігри, які об’єднують людей.",
    brandHomeAria: "Noke Games, головна", languageLabel: "Мова", languageAria: "Вибрати мову",
    headerNote: "Незалежна студія · Чилі", heroEyebrow: "МАЛА СТУДІЯ, ВЕЛИКІ ІГРИ",
    heroTitle: "Ігри, створені свідомо.",
    heroLede: "Noke Games — незалежна чилійська студія, що створює зрозумілі й продумані ігри, які об’єднують людей, партія за партією.",
    heroStatus: "Створюємо наш перший каталог", objectIdeas: "Ідеї", objectGame: "Гра", objectCommunity: "Спільнота",
    projectEyebrow: "У РОЗРОБЦІ", projectTitle: "Наші проєкти.",
    projectIntro: "Ми розробляємо відкрито, тестуємо рано й дозволяємо досвіду задавати темп.",
    projectStatus: "Активно розробляється",
    projectCopy: "Швидкі багатомовні шахи без відволікань для зрозумілої гри на будь-якому пристрої.",
    projectLink: "Відкрити GridMate Chess", fwdTagline: "Командуйте за лінією фронту.",
    fwdCopy: "Тактичне керування фахівцями й автономні рейди, де важливі підготовка та наслідки.",
    fwdLink: "Відкрити FWD OPERATORS", principlesEyebrow: "ЯК МИ СТВОРЮЄМО", principlesTitle: "Спочатку враження.",
    gameplayTitle: "Спочатку ігровий процес", gameplayCopy: "Кожне рішення починається з відчуттів від гри, а не з нескінченного списку функцій.",
    globalTitle: "Глобально від початку", globalCopy: "Доступність, кілька мов і пристроїв закладені в основу.",
    clarityTitle: "Без зайвого шуму", clarityCopy: "Чесний дизайн, зрозумілі системи й жодних платних переваг.",
    copyright: "© 2026 NokeGamesCL. Усі права захищено.",
  },
  ar: {
    metaTitle: "Noke Games — ألعاب صُنعت بقصد",
    metaDescription: "Noke Games استوديو تشيلي مستقل يصنع تجارب واضحة ومدروسة تجمع الناس.",
    brandHomeAria: "Noke Games، الصفحة الرئيسية", languageLabel: "اللغة", languageAria: "اختر اللغة",
    headerNote: "استوديو مستقل · تشيلي", heroEyebrow: "استوديو صغير، ألعاب كبيرة",
    heroTitle: "ألعاب صُنعت بقصد.",
    heroLede: "Noke Games استوديو تشيلي مستقل يصنع تجارب واضحة ومدروسة تجمع الناس، مباراة بعد أخرى.",
    heroStatus: "نبني مجموعتنا الأولى", objectIdeas: "أفكار", objectGame: "اللعب", objectCommunity: "المجتمع",
    projectEyebrow: "قيد التطوير", projectTitle: "مشاريعنا.",
    projectIntro: "نطوّر علنًا، ونختبر مبكرًا، وندع التجربة تحدد الإيقاع.",
    projectStatus: "قيد التطوير النشط",
    projectCopy: "تجربة شطرنج سريعة ومتعددة اللغات ومن دون تشتيت، مصممة للعب الواضح على أي جهاز.",
    projectLink: "اكتشف GridMate Chess", fwdTagline: "قد من خلف خط المواجهة.",
    fwdCopy: "إدارة تكتيكية للمتخصصين وغارات مستقلة تصبح فيها الاستعدادات والنتائج مهمة.",
    fwdLink: "اكتشف FWD OPERATORS", principlesEyebrow: "كيف نصنع", principlesTitle: "التجربة أولًا.",
    gameplayTitle: "أسلوب اللعب أولًا", gameplayCopy: "يبدأ كل قرار من شعور اللعب، لا من قائمة لا تنتهي من الميزات.",
    globalTitle: "عالمي منذ البداية", globalCopy: "سهولة الوصول وتعدد اللغات والأجهزة جزء من الأساس.",
    clarityTitle: "من دون ضوضاء", clarityCopy: "تصميم صادق وأنظمة واضحة ولا أفضلية غير عادلة مقابل الدفع.",
    copyright: "© 2026 NokeGamesCL. جميع الحقوق محفوظة.",
  },
  hi: {
    metaTitle: "Noke Games — उद्देश्य के साथ बनाए गए गेम",
    metaDescription: "Noke Games एक स्वतंत्र चिली स्टूडियो है जो लोगों को जोड़ने वाले स्पष्ट और विचारशील अनुभव बनाता है।",
    brandHomeAria: "Noke Games, होम", languageLabel: "भाषा", languageAria: "भाषा चुनें",
    headerNote: "स्वतंत्र स्टूडियो · चिली", heroEyebrow: "छोटा स्टूडियो, बड़े गेम",
    heroTitle: "उद्देश्य के साथ बनाए गए गेम।",
    heroLede: "Noke Games एक स्वतंत्र चिली स्टूडियो है जो एक समय में एक गेम के माध्यम से लोगों को जोड़ने वाले स्पष्ट और विचारशील अनुभव बनाता है।",
    heroStatus: "हम अपना पहला कैटलॉग बना रहे हैं", objectIdeas: "विचार", objectGame: "खेल", objectCommunity: "समुदाय",
    projectEyebrow: "विकास में", projectTitle: "हमारे प्रोजेक्ट।",
    projectIntro: "हम सार्वजनिक रूप से बनाते हैं, जल्दी परीक्षण करते हैं और अनुभव को गति तय करने देते हैं।",
    projectStatus: "सक्रिय विकास में",
    projectCopy: "तेज़, बहुभाषी और बिना ध्यान भटकाए शतरंज का अनुभव, हर डिवाइस पर स्पष्ट खेल के लिए बनाया गया।",
    projectLink: "GridMate Chess देखें", fwdTagline: "अग्रिम पंक्ति के पार से कमान करें।",
    fwdCopy: "सामरिक विशेषज्ञ प्रबंधन और स्वायत्त रेड, जहाँ तैयारी और परिणाम मायने रखते हैं।",
    fwdLink: "FWD OPERATORS देखें", principlesEyebrow: "हम कैसे बनाते हैं", principlesTitle: "अनुभव पहले।",
    gameplayTitle: "गेमप्ले पहले", gameplayCopy: "हर निर्णय खेलने के अनुभव से शुरू होता है, सुविधाओं की अंतहीन सूची से नहीं।",
    globalTitle: "शुरुआत से वैश्विक", globalCopy: "पहुँच, कई भाषाएँ और डिवाइस आधार का हिस्सा हैं।",
    clarityTitle: "बिना शोर", clarityCopy: "ईमानदार डिज़ाइन, स्पष्ट सिस्टम और भुगतान से कोई अनुचित लाभ नहीं।",
    copyright: "© 2026 NokeGamesCL. सर्वाधिकार सुरक्षित।",
  },
  zh: {
    metaTitle: "Noke Games — 用心制作的游戏",
    metaDescription: "Noke Games 是一家独立的智利工作室，致力于打造清晰、用心并连接玩家的体验。",
    brandHomeAria: "Noke Games，首页", languageLabel: "语言", languageAria: "选择语言",
    headerNote: "独立工作室 · 智利", heroEyebrow: "小型工作室，精彩游戏",
    heroTitle: "用心制作的游戏。",
    heroLede: "Noke Games 是一家独立的智利工作室，致力于打造清晰、用心并通过一场场游戏连接玩家的体验。",
    heroStatus: "正在构建我们的首批作品", objectIdeas: "创意", objectGame: "游戏", objectCommunity: "社区",
    projectEyebrow: "开发中", projectTitle: "我们的项目。",
    projectIntro: "我们公开开发、尽早测试，让实际体验决定前进节奏。",
    projectStatus: "积极开发中",
    projectCopy: "快速、多语言、无干扰的国际象棋体验，让你在任何设备上都能清晰对弈。",
    projectLink: "了解 GridMate Chess", fwdTagline: "在前线之外指挥。",
    fwdCopy: "管理战术专家与自主突袭，让准备和后果真正重要。",
    fwdLink: "了解 FWD OPERATORS", principlesEyebrow: "我们的创作方式", principlesTitle: "体验优先。",
    gameplayTitle: "玩法优先", gameplayCopy: "每个决定都始于游玩感受，而不是无穷无尽的功能清单。",
    globalTitle: "从一开始面向全球", globalCopy: "无障碍、多语言和多设备支持都是基础的一部分。",
    clarityTitle: "没有噪音", clarityCopy: "诚实的设计、清晰的系统，不以付费换取不公平优势。",
    copyright: "© 2026 NokeGamesCL。保留所有权利。",
  },
  ja: {
    metaTitle: "Noke Games — 意志を込めて作るゲーム",
    metaDescription: "Noke Gamesは、人と人をつなぐ明快で丁寧な体験を作るチリのインディーゲームスタジオです。",
    brandHomeAria: "Noke Games、ホーム", languageLabel: "言語", languageAria: "言語を選択",
    headerNote: "インディースタジオ · チリ", heroEyebrow: "小さなスタジオ、大きなゲーム",
    heroTitle: "意志を込めて作るゲーム。",
    heroLede: "Noke Gamesは、一局ずつ人と人をつなぐ、明快で丁寧な体験を作るチリのインディースタジオです。",
    heroStatus: "最初のカタログを制作中", objectIdeas: "アイデア", objectGame: "ゲーム", objectCommunity: "コミュニティ",
    projectEyebrow: "開発中", projectTitle: "私たちのプロジェクト。",
    projectIntro: "開発を公開し、早期にテストし、体験そのものにペースを決めてもらいます。",
    projectStatus: "積極的に開発中",
    projectCopy: "あらゆる端末で明快に遊べる、高速・多言語・気が散らないチェス体験。",
    projectLink: "GridMate Chessを見る", fwdTagline: "前線の向こうから指揮せよ。",
    fwdCopy: "準備と結果が重要になる、戦術的な専門家管理と自律レイド。",
    fwdLink: "FWD OPERATORSを見る", principlesEyebrow: "私たちの作り方", principlesTitle: "体験を第一に。",
    gameplayTitle: "ゲームプレイ優先", gameplayCopy: "すべての判断は機能の長い一覧ではなく、遊んだ感覚から始まります。",
    globalTitle: "最初からグローバル", globalCopy: "アクセシビリティ、多言語、複数端末への対応は基盤の一部です。",
    clarityTitle: "ノイズなし", clarityCopy: "誠実なデザイン、明快な仕組み、支払いによる不公平な優位性はありません。",
    copyright: "© 2026 NokeGamesCL. 無断転載を禁じます。",
  },
  ko: {
    metaTitle: "Noke Games — 의도를 담아 만든 게임",
    metaDescription: "Noke Games는 사람들을 연결하는 명확하고 세심한 경험을 만드는 칠레의 인디 스튜디오입니다.",
    brandHomeAria: "Noke Games, 홈", languageLabel: "언어", languageAria: "언어 선택",
    headerNote: "인디 스튜디오 · 칠레", heroEyebrow: "작은 스튜디오, 큰 게임",
    heroTitle: "의도를 담아 만든 게임.",
    heroLede: "Noke Games는 한 판씩 사람들을 연결하는 명확하고 세심한 경험을 만드는 칠레의 인디 스튜디오입니다.",
    heroStatus: "첫 번째 게임 목록을 만드는 중", objectIdeas: "아이디어", objectGame: "게임", objectCommunity: "커뮤니티",
    projectEyebrow: "개발 중", projectTitle: "우리의 프로젝트.",
    projectIntro: "개발 과정을 공개하고 일찍 테스트하며 경험이 속도를 정하도록 합니다.",
    projectStatus: "활발히 개발 중",
    projectCopy: "모든 기기에서 명확하게 즐길 수 있도록 설계된 빠르고 다국어를 지원하는 집중형 체스 경험입니다.",
    projectLink: "GridMate Chess 알아보기", fwdTagline: "전선 너머에서 지휘하라.",
    fwdCopy: "준비와 결과가 중요한 전술 전문가 관리와 자율 레이드.",
    fwdLink: "FWD OPERATORS 알아보기", principlesEyebrow: "우리가 만드는 방식", principlesTitle: "경험을 최우선으로.",
    gameplayTitle: "게임플레이 우선", gameplayCopy: "모든 결정은 끝없는 기능 목록이 아니라 플레이 감각에서 시작합니다.",
    globalTitle: "처음부터 글로벌", globalCopy: "접근성, 여러 언어와 기기 지원은 기반의 일부입니다.",
    clarityTitle: "불필요한 소음 없이", clarityCopy: "정직한 디자인, 명확한 시스템, 결제로 얻는 불공정한 이점은 없습니다.",
    copyright: "© 2026 NokeGamesCL. 모든 권리 보유.",
  },
};

const progressTranslations = {
  en: {
    projectStatus: "Under construction", currentStageLabel: "Current stage", currentUpdateLabel: "Now", nextMilestoneLabel: "Next milestone", updatedLabel: "Updated",
    chessProgressAria: "GridMate Chess development progress", chessStage: "Stage 4 of 5 · Private online beta", chessUpdateTitle: "New in Beta: invitation matches", chessUpdateCopy: "Create or join a private room with a short code. Includes player chat and reliable reconnection while we test stability.", chessNextMilestone: "Global matchmaking",
    fwdProgressAria: "FWD OPERATORS development progress", fwdStage: "Stage 1 of 5 · Pre-production", fwdUpdateTitle: "Direction and core systems", fwdUpdateCopy: "We are defining the identity, operators, and structure of tactical raids.", fwdNextMilestone: "First playable prototype",
  },
  es: {
    projectStatus: "En construcción", currentStageLabel: "Etapa actual", currentUpdateLabel: "Ahora", nextMilestoneLabel: "Próximo hito", updatedLabel: "Actualizado",
    chessProgressAria: "Progreso de desarrollo de GridMate Chess", chessStage: "Etapa 4 de 5 · Beta online privada", chessUpdateTitle: "Nuevo en Beta: partidas con invitación", chessUpdateCopy: "Crea una sala privada o únete con un código corto. Incluye chat entre jugadores y reconexión confiable mientras probamos su estabilidad.", chessNextMilestone: "Matchmaking global",
    fwdProgressAria: "Progreso de desarrollo de FWD OPERATORS", fwdStage: "Etapa 1 de 5 · Preproducción", fwdUpdateTitle: "Dirección y sistemas base", fwdUpdateCopy: "Estamos definiendo la identidad, los operadores y la estructura de las incursiones tácticas.", fwdNextMilestone: "Primer prototipo jugable",
  },
  pt: {
    projectStatus: "Em construção", currentStageLabel: "Etapa atual", currentUpdateLabel: "Agora", nextMilestoneLabel: "Próximo marco", updatedLabel: "Atualizado",
    chessProgressAria: "Progresso de desenvolvimento do GridMate Chess", chessStage: "Etapa 4 de 5 · Beta online privada", chessUpdateTitle: "Novo na Beta: partidas por convite", chessUpdateCopy: "Crie uma sala privada ou entre com um código curto. Inclui chat entre jogadores e reconexão confiável enquanto testamos a estabilidade.", chessNextMilestone: "Matchmaking global",
    fwdProgressAria: "Progresso de desenvolvimento do FWD OPERATORS", fwdStage: "Etapa 1 de 5 · Pré-produção", fwdUpdateTitle: "Direção e sistemas principais", fwdUpdateCopy: "Estamos definindo a identidade, os operadores e a estrutura das incursões táticas.", fwdNextMilestone: "Primeiro protótipo jogável",
  },
  fr: {
    projectStatus: "En construction", currentStageLabel: "Étape actuelle", currentUpdateLabel: "En ce moment", nextMilestoneLabel: "Prochain jalon", updatedLabel: "Mis à jour",
    chessProgressAria: "Avancement du développement de GridMate Chess", chessStage: "Étape 4 sur 5 · Bêta privée en ligne", chessUpdateTitle: "Nouveau en bêta : parties sur invitation", chessUpdateCopy: "Créez un salon privé ou rejoignez-le avec un code court. Chat entre joueurs et reconnexion fiable inclus pendant nos tests de stabilité.", chessNextMilestone: "Matchmaking mondial",
    fwdProgressAria: "Avancement du développement de FWD OPERATORS", fwdStage: "Étape 1 sur 5 · Préproduction", fwdUpdateTitle: "Direction et systèmes de base", fwdUpdateCopy: "Nous définissons l’identité, les opérateurs et la structure des raids tactiques.", fwdNextMilestone: "Premier prototype jouable",
  },
  de: {
    projectStatus: "Im Aufbau", currentStageLabel: "Aktuelle Phase", currentUpdateLabel: "Jetzt", nextMilestoneLabel: "Nächster Meilenstein", updatedLabel: "Aktualisiert",
    chessProgressAria: "Entwicklungsfortschritt von GridMate Chess", chessStage: "Phase 4 von 5 · Private Online-Beta", chessUpdateTitle: "Neu in der Beta: Einladungspartien", chessUpdateCopy: "Erstelle einen privaten Raum oder tritt mit einem kurzen Code bei. Mit Spielerchat und zuverlässiger Wiederverbindung während der Stabilitätstests.", chessNextMilestone: "Globales Matchmaking",
    fwdProgressAria: "Entwicklungsfortschritt von FWD OPERATORS", fwdStage: "Phase 1 von 5 · Vorproduktion", fwdUpdateTitle: "Ausrichtung und Kernsysteme", fwdUpdateCopy: "Wir definieren Identität, Operatoren und Struktur der taktischen Raids.", fwdNextMilestone: "Erster spielbarer Prototyp",
  },
  it: {
    projectStatus: "In costruzione", currentStageLabel: "Fase attuale", currentUpdateLabel: "Ora", nextMilestoneLabel: "Prossimo traguardo", updatedLabel: "Aggiornato",
    chessProgressAria: "Avanzamento dello sviluppo di GridMate Chess", chessStage: "Fase 4 di 5 · Beta privata online", chessUpdateTitle: "Novità in beta: partite su invito", chessUpdateCopy: "Crea una stanza privata o entra con un codice breve. Include chat tra giocatori e riconnessione affidabile durante i test di stabilità.", chessNextMilestone: "Matchmaking globale",
    fwdProgressAria: "Avanzamento dello sviluppo di FWD OPERATORS", fwdStage: "Fase 1 di 5 · Pre-produzione", fwdUpdateTitle: "Direzione e sistemi principali", fwdUpdateCopy: "Stiamo definendo l’identità, gli operatori e la struttura delle incursioni tattiche.", fwdNextMilestone: "Primo prototipo giocabile",
  },
  hr: {
    projectStatus: "U izradi", currentStageLabel: "Trenutna faza", currentUpdateLabel: "Sada", nextMilestoneLabel: "Sljedeći cilj", updatedLabel: "Ažurirano",
    chessProgressAria: "Napredak razvoja igre GridMate Chess", chessStage: "Faza 4 od 5 · Privatna mrežna beta", chessUpdateTitle: "Novo u beti: partije s pozivnicom", chessUpdateCopy: "Stvorite privatnu sobu ili se pridružite kratkim kodom. Uključuje razgovor igrača i pouzdano ponovno povezivanje tijekom testiranja stabilnosti.", chessNextMilestone: "Globalno uparivanje",
    fwdProgressAria: "Napredak razvoja igre FWD OPERATORS", fwdStage: "Faza 1 od 5 · Predprodukcija", fwdUpdateTitle: "Smjer i osnovni sustavi", fwdUpdateCopy: "Definiramo identitet, operativce i strukturu taktičkih prepada.", fwdNextMilestone: "Prvi igrivi prototip",
  },
  pl: {
    projectStatus: "W budowie", currentStageLabel: "Obecny etap", currentUpdateLabel: "Teraz", nextMilestoneLabel: "Następny cel", updatedLabel: "Zaktualizowano",
    chessProgressAria: "Postęp prac nad GridMate Chess", chessStage: "Etap 4 z 5 · Prywatna beta online", chessUpdateTitle: "Nowość w becie: partie na zaproszenie", chessUpdateCopy: "Utwórz prywatny pokój lub dołącz krótkim kodem. Obejmuje czat graczy i niezawodne ponowne łączenie podczas testów stabilności.", chessNextMilestone: "Globalny matchmaking",
    fwdProgressAria: "Postęp prac nad FWD OPERATORS", fwdStage: "Etap 1 z 5 · Preprodukcja", fwdUpdateTitle: "Kierunek i systemy podstawowe", fwdUpdateCopy: "Definiujemy tożsamość, operatorów i strukturę rajdów taktycznych.", fwdNextMilestone: "Pierwszy grywalny prototyp",
  },
  cs: {
    projectStatus: "Ve výstavbě", currentStageLabel: "Aktuální fáze", currentUpdateLabel: "Nyní", nextMilestoneLabel: "Další milník", updatedLabel: "Aktualizováno",
    chessProgressAria: "Postup vývoje GridMate Chess", chessStage: "Fáze 4 z 5 · Soukromá online beta", chessUpdateTitle: "Novinka v betě: partie na pozvání", chessUpdateCopy: "Vytvořte soukromou místnost nebo se připojte krátkým kódem. Obsahuje chat hráčů a spolehlivé opětovné připojení během testů stability.", chessNextMilestone: "Globální matchmaking",
    fwdProgressAria: "Postup vývoje FWD OPERATORS", fwdStage: "Fáze 1 z 5 · Předprodukce", fwdUpdateTitle: "Směr a základní systémy", fwdUpdateCopy: "Definujeme identitu, operátory a strukturu taktických nájezdů.", fwdNextMilestone: "První hratelný prototyp",
  },
  nl: {
    projectStatus: "In aanbouw", currentStageLabel: "Huidige fase", currentUpdateLabel: "Nu", nextMilestoneLabel: "Volgende mijlpaal", updatedLabel: "Bijgewerkt",
    chessProgressAria: "Ontwikkelingsvoortgang van GridMate Chess", chessStage: "Fase 4 van 5 · Privé online bèta", chessUpdateTitle: "Nieuw in bèta: partijen op uitnodiging", chessUpdateCopy: "Maak een privékamer of doe mee met een korte code. Inclusief spelerschat en betrouwbare herverbinding tijdens stabiliteitstests.", chessNextMilestone: "Wereldwijde matchmaking",
    fwdProgressAria: "Ontwikkelingsvoortgang van FWD OPERATORS", fwdStage: "Fase 1 van 5 · Preproductie", fwdUpdateTitle: "Richting en kernsystemen", fwdUpdateCopy: "We bepalen de identiteit, operators en structuur van de tactische raids.", fwdNextMilestone: "Eerste speelbare prototype",
  },
  tr: {
    projectStatus: "Yapım aşamasında", currentStageLabel: "Mevcut aşama", currentUpdateLabel: "Şimdi", nextMilestoneLabel: "Sonraki hedef", updatedLabel: "Güncellendi",
    chessProgressAria: "GridMate Chess geliştirme ilerlemesi", chessStage: "Aşama 4/5 · Özel çevrimiçi beta", chessUpdateTitle: "Beta'da yeni: davetli maçlar", chessUpdateCopy: "Özel bir oda oluşturun veya kısa kodla katılın. Kararlılık testleri sırasında oyuncu sohbeti ve güvenilir yeniden bağlanma içerir.", chessNextMilestone: "Küresel eşleştirme",
    fwdProgressAria: "FWD OPERATORS geliştirme ilerlemesi", fwdStage: "Aşama 1/5 · Ön prodüksiyon", fwdUpdateTitle: "Yön ve temel sistemler", fwdUpdateCopy: "Kimliği, operatörleri ve taktik baskınların yapısını tanımlıyoruz.", fwdNextMilestone: "İlk oynanabilir prototip",
  },
  ru: {
    projectStatus: "В разработке", currentStageLabel: "Текущий этап", currentUpdateLabel: "Сейчас", nextMilestoneLabel: "Следующая цель", updatedLabel: "Обновлено",
    chessProgressAria: "Ход разработки GridMate Chess", chessStage: "Этап 4 из 5 · Приватная онлайн-бета", chessUpdateTitle: "Новое в бете: партии по приглашению", chessUpdateCopy: "Создайте приватную комнату или войдите по короткому коду. Доступны чат игроков и надёжное переподключение во время тестирования стабильности.", chessNextMilestone: "Глобальный матчмейкинг",
    fwdProgressAria: "Ход разработки FWD OPERATORS", fwdStage: "Этап 1 из 5 · Предпроизводство", fwdUpdateTitle: "Направление и базовые системы", fwdUpdateCopy: "Мы определяем стиль, операторов и структуру тактических рейдов.", fwdNextMilestone: "Первый игровой прототип",
  },
  uk: {
    projectStatus: "У розробці", currentStageLabel: "Поточний етап", currentUpdateLabel: "Зараз", nextMilestoneLabel: "Наступна ціль", updatedLabel: "Оновлено",
    chessProgressAria: "Перебіг розробки GridMate Chess", chessStage: "Етап 4 із 5 · Приватна онлайн-бета", chessUpdateTitle: "Нове в бета-версії: партії за запрошенням", chessUpdateCopy: "Створіть приватну кімнату або приєднайтеся за коротким кодом. Є чат гравців і надійне повторне підключення під час тестування стабільності.", chessNextMilestone: "Глобальний матчмейкінг",
    fwdProgressAria: "Перебіг розробки FWD OPERATORS", fwdStage: "Етап 1 із 5 · Передвиробництво", fwdUpdateTitle: "Напрям і базові системи", fwdUpdateCopy: "Ми визначаємо стиль, операторів і структуру тактичних рейдів.", fwdNextMilestone: "Перший ігровий прототип",
  },
  ar: {
    projectStatus: "قيد الإنشاء", currentStageLabel: "المرحلة الحالية", currentUpdateLabel: "الآن", nextMilestoneLabel: "المحطة التالية", updatedLabel: "آخر تحديث",
    chessProgressAria: "تقدم تطوير GridMate Chess", chessStage: "المرحلة 4 من 5 · النسخة التجريبية الخاصة عبر الإنترنت", chessUpdateTitle: "جديد في النسخة التجريبية: مباريات بالدعوة", chessUpdateCopy: "أنشئ غرفة خاصة أو انضم برمز قصير. تتضمن دردشة بين اللاعبين وإعادة اتصال موثوقة أثناء اختبار الاستقرار.", chessNextMilestone: "مطابقة عالمية",
    fwdProgressAria: "تقدم تطوير FWD OPERATORS", fwdStage: "المرحلة 1 من 5 · ما قبل الإنتاج", fwdUpdateTitle: "التوجه والأنظمة الأساسية", fwdUpdateCopy: "نعمل على تحديد الهوية والعملاء وبنية الغارات التكتيكية.", fwdNextMilestone: "أول نموذج أولي قابل للعب",
  },
  hi: {
    projectStatus: "निर्माणाधीन", currentStageLabel: "वर्तमान चरण", currentUpdateLabel: "अभी", nextMilestoneLabel: "अगला लक्ष्य", updatedLabel: "अपडेट किया गया",
    chessProgressAria: "GridMate Chess विकास की प्रगति", chessStage: "चरण 4/5 · निजी ऑनलाइन बीटा", chessUpdateTitle: "बीटा में नया: आमंत्रण मैच", chessUpdateCopy: "निजी कमरा बनाएँ या छोटे कोड से जुड़ें। स्थिरता परीक्षण के दौरान खिलाड़ी चैट और भरोसेमंद पुनःकनेक्शन शामिल हैं।", chessNextMilestone: "वैश्विक मैचमेकिंग",
    fwdProgressAria: "FWD OPERATORS विकास की प्रगति", fwdStage: "चरण 1/5 · पूर्व-निर्माण", fwdUpdateTitle: "दिशा और मूल प्रणालियाँ", fwdUpdateCopy: "हम पहचान, ऑपरेटरों और सामरिक रेड की संरचना तय कर रहे हैं।", fwdNextMilestone: "पहला खेलने योग्य प्रोटोटाइप",
  },
  zh: {
    projectStatus: "正在开发", currentStageLabel: "当前阶段", currentUpdateLabel: "目前", nextMilestoneLabel: "下一里程碑", updatedLabel: "更新时间",
    chessProgressAria: "GridMate Chess 开发进度", chessStage: "第 4/5 阶段 · 私人在线测试版", chessUpdateTitle: "Beta 新功能：邀请对局", chessUpdateCopy: "创建私人房间或使用短码加入。稳定性测试期间提供玩家聊天和可靠的重新连接。", chessNextMilestone: "全球匹配",
    fwdProgressAria: "FWD OPERATORS 开发进度", fwdStage: "第 1/5 阶段 · 前期制作", fwdUpdateTitle: "方向与核心系统", fwdUpdateCopy: "我们正在确定游戏定位、干员以及战术突袭的结构。", fwdNextMilestone: "首个可玩原型",
  },
  ja: {
    projectStatus: "開発中", currentStageLabel: "現在の段階", currentUpdateLabel: "現在", nextMilestoneLabel: "次の目標", updatedLabel: "更新日",
    chessProgressAria: "GridMate Chess の開発進捗", chessStage: "第4段階／全5段階 · プライベートオンラインベータ", chessUpdateTitle: "ベータ版の新機能：招待対局", chessUpdateCopy: "プライベートルームを作成するか、短いコードで参加できます。安定性テスト中はプレイヤーチャットと確実な再接続に対応します。", chessNextMilestone: "グローバルマッチメイキング",
    fwdProgressAria: "FWD OPERATORS の開発進捗", fwdStage: "第1段階／全5段階 · プリプロダクション", fwdUpdateTitle: "方向性と基幹システム", fwdUpdateCopy: "作品の個性、オペレーター、戦術レイドの構造を定めています。", fwdNextMilestone: "最初のプレイ可能なプロトタイプ",
  },
  ko: {
    projectStatus: "개발 중", currentStageLabel: "현재 단계", currentUpdateLabel: "현재", nextMilestoneLabel: "다음 목표", updatedLabel: "업데이트",
    chessProgressAria: "GridMate Chess 개발 진행 상황", chessStage: "4/5단계 · 비공개 온라인 베타", chessUpdateTitle: "베타 신규 기능: 초대 대국", chessUpdateCopy: "비공개 방을 만들거나 짧은 코드로 참가하세요. 안정성 테스트 동안 플레이어 채팅과 안정적인 재연결을 지원합니다.", chessNextMilestone: "글로벌 매치메이킹",
    fwdProgressAria: "FWD OPERATORS 개발 진행 상황", fwdStage: "1/5단계 · 프리프로덕션", fwdUpdateTitle: "방향성과 핵심 시스템", fwdUpdateCopy: "정체성, 오퍼레이터, 전술 레이드의 구조를 정의하고 있습니다.", fwdNextMilestone: "첫 플레이 가능 프로토타입",
  },
};

Object.entries(progressTranslations).forEach(([code, progress]) => {
  Object.assign(translations[code], progress);
});

// Latest GridMate milestone. Kept as a small overlay so every launch language
// receives the same dated project news without rewriting historical copy.
const gridMateCompetitiveUpdate = {
  en: { chessStage: "Stage 4 of 5 · Public Beta 0.2.1", chessUpdateTitle: "GridMate in 24 days: playable beta", chessUpdateCopy: "GridMate now brings together local play, private invitations, ranked matchmaking, tournaments, computer play, challenges, Academy, friends, profiles and cosmetics. The next pass is about reliability, mobile comfort and clearer learning.", chessNextMilestone: "Reliability pass for online play, Academy and social features" },
  es: { chessStage: "Etapa 4 de 5 · Beta pública 0.2.1", chessUpdateTitle: "GridMate en 24 días: beta jugable", chessUpdateCopy: "GridMate ya reúne juego local, invitaciones privadas, matchmaking clasificatorio, torneos, computadora, desafíos, Academia, amigos, perfiles y cosméticos. La siguiente pasada va por confiabilidad, comodidad móvil y aprendizaje más claro.", chessNextMilestone: "Pasada de confiabilidad para online, Academia y funciones sociales" },
  pt: { chessStage: "Etapa 4 de 5 · Beta pública 0.2.1", chessUpdateTitle: "GridMate em 24 dias: beta jogável", chessUpdateCopy: "GridMate já reúne jogo local, convites privados, matchmaking ranqueado, torneios, computador, desafios, Academia, amigos, perfis e cosméticos. A próxima etapa foca confiabilidade, conforto no celular e aprendizado mais claro.", chessNextMilestone: "Passada de confiabilidade para online, Academia e social" },
  fr: { chessStage: "Étape 4 sur 5 · Bêta publique 0.2.1", chessUpdateTitle: "GridMate en 24 jours : bêta jouable", chessUpdateCopy: "GridMate réunit maintenant jeu local, invitations privées, matchmaking classé, tournois, ordinateur, défis, Académie, amis, profils et cosmétiques. La suite vise fiabilité, confort mobile et apprentissage plus clair.", chessNextMilestone: "Passe de fiabilité pour le jeu en ligne, l’Académie et le social" },
  de: { chessStage: "Phase 4 von 5 · Öffentliche Beta 0.2.1", chessUpdateTitle: "GridMate in 24 Tagen: spielbare Beta", chessUpdateCopy: "GridMate vereint jetzt lokales Spiel, private Einladungen, Ranglisten-Matchmaking, Turniere, Computer, Aufgaben, Akademie, Freunde, Profile und Kosmetik. Der nächste Schritt fokussiert Zuverlässigkeit, mobile Bedienung und klareres Lernen.", chessNextMilestone: "Zuverlässigkeit für Online-Spiel, Akademie und soziale Funktionen" },
  it: { chessStage: "Fase 4 di 5 · Beta pubblica 0.2.1", chessUpdateTitle: "GridMate in 24 giorni: beta giocabile", chessUpdateCopy: "GridMate ora unisce gioco locale, inviti privati, matchmaking classificato, tornei, computer, sfide, Accademia, amici, profili e cosmetici. La prossima fase punta su affidabilità, comodità mobile e apprendimento più chiaro.", chessNextMilestone: "Passata di affidabilità per online, Accademia e funzioni social" },
  hr: { chessStage: "Faza 4 od 5 · Javna beta 0.2.1", chessUpdateTitle: "GridMate u 24 dana: igriva beta", chessUpdateCopy: "GridMate sada povezuje lokalnu igru, privatne pozivnice, rangirano uparivanje, turnire, računalo, izazove, Akademiju, prijatelje, profile i kozmetiku. Sljedeći prolaz usmjeren je na pouzdanost, mobilnu udobnost i jasnije učenje.", chessNextMilestone: "Pouzdanost za online igru, Akademiju i društvene značajke" },
  pl: { chessStage: "Etap 4 z 5 · Publiczna beta 0.2.1", chessUpdateTitle: "GridMate w 24 dni: grywalna beta", chessUpdateCopy: "GridMate łączy już grę lokalną, prywatne zaproszenia, rankingowy matchmaking, turnieje, komputer, wyzwania, Akademię, znajomych, profile i kosmetykę. Następny etap to niezawodność, wygoda mobilna i czytelniejsza nauka.", chessNextMilestone: "Niezawodność online, Akademii i funkcji społecznych" },
  cs: { chessStage: "Fáze 4 z 5 · Veřejná beta 0.2.1", chessUpdateTitle: "GridMate za 24 dní: hratelná beta", chessUpdateCopy: "GridMate už spojuje místní hru, soukromé pozvánky, hodnocené párování, turnaje, počítač, výzvy, Akademii, přátele, profily a kosmetiku. Další krok se zaměří na spolehlivost, pohodlí na mobilu a jasnější učení.", chessNextMilestone: "Spolehlivost online hry, Akademie a sociálních funkcí" },
  nl: { chessStage: "Fase 4 van 5 · Openbare bèta 0.2.1", chessUpdateTitle: "GridMate in 24 dagen: speelbare bèta", chessUpdateCopy: "GridMate brengt nu lokaal spel, privé-uitnodigingen, ranked matchmaking, toernooien, computer, uitdagingen, Academie, vrienden, profielen en cosmetica samen. De volgende ronde draait om betrouwbaarheid, mobiel comfort en duidelijker leren.", chessNextMilestone: "Betrouwbaarheid voor online spel, Academie en sociale functies" },
  tr: { chessStage: "Aşama 4/5 · Herkese açık Beta 0.2.1", chessUpdateTitle: "24 günde GridMate: oynanabilir beta", chessUpdateCopy: "GridMate artık yerel oyun, özel davetler, dereceli eşleştirme, turnuvalar, bilgisayar, görevler, Akademi, arkadaşlar, profiller ve kozmetikleri bir araya getiriyor. Sıradaki geçiş güvenilirlik, mobil rahatlık ve daha net öğrenme üzerine.", chessNextMilestone: "Çevrimiçi oyun, Akademi ve sosyal özellikler için güvenilirlik" },
  ru: { chessStage: "Этап 4 из 5 · Открытая Beta 0.2.1", chessUpdateTitle: "GridMate за 24 дня: играбельная бета", chessUpdateCopy: "GridMate уже объединяет локальную игру, приватные приглашения, рейтинговый подбор, турниры, компьютер, задачи, Академию, друзей, профили и косметику. Следующий проход — надёжность, мобильный комфорт и более понятное обучение.", chessNextMilestone: "Надёжность онлайн-игры, Академии и социальных функций" },
  uk: { chessStage: "Етап 4 із 5 · Відкрита Beta 0.2.1", chessUpdateTitle: "GridMate за 24 дні: іграбельна бета", chessUpdateCopy: "GridMate вже поєднує локальну гру, приватні запрошення, рейтинговий підбір, турніри, комп’ютер, виклики, Академію, друзів, профілі й косметику. Наступний прохід — надійність, мобільна зручність і зрозуміліше навчання.", chessNextMilestone: "Надійність онлайн-гри, Академії та соціальних функцій" },
  ar: { chessStage: "المرحلة 4 من 5 · Beta 0.2.1 العامة", chessUpdateTitle: "GridMate خلال 24 يومًا: نسخة قابلة للعب", chessUpdateCopy: "يجمع GridMate الآن اللعب المحلي والدعوات الخاصة والمطابقة المصنفة والبطولات واللعب ضد الكمبيوتر والتحديات والأكاديمية والأصدقاء والملفات والمظاهر. تركز المرحلة التالية على الموثوقية وراحة الهاتف والتعلم الأوضح.", chessNextMilestone: "تحسين موثوقية اللعب عبر الإنترنت والأكاديمية والميزات الاجتماعية" },
  hi: { chessStage: "चरण 4/5 · सार्वजनिक Beta 0.2.1", chessUpdateTitle: "24 दिनों में GridMate: खेलने योग्य बीटा", chessUpdateCopy: "GridMate अब लोकल खेल, निजी आमंत्रण, रैंक्ड मैचमेकिंग, टूर्नामेंट, कंप्यूटर, चुनौतियाँ, अकादमी, दोस्त, प्रोफ़ाइल और कॉस्मेटिक्स को साथ लाता है। अगला पास भरोसेमंद ऑनलाइन, मोबाइल आराम और साफ़ सीखने पर है।", chessNextMilestone: "ऑनलाइन खेल, अकादमी और सामाजिक सुविधाओं की भरोसेमंदी" },
  zh: { chessStage: "第 4/5 阶段 · 公开 Beta 0.2.1", chessUpdateTitle: "24 天的 GridMate：可玩的测试版", chessUpdateCopy: "GridMate 现在整合了本地对局、私人邀请、排位匹配、锦标赛、电脑对手、挑战、学院、好友、资料和装饰。下一步重点是可靠性、手机舒适度和更清楚的学习体验。", chessNextMilestone: "提升在线对局、学院和社交功能的可靠性" },
  ja: { chessStage: "第4段階／全5段階 · 公開Beta 0.2.1", chessUpdateTitle: "24日間のGridMate：遊べるベータ", chessUpdateCopy: "GridMateはローカル対局、プライベート招待、レート戦、大会、コンピューター、チャレンジ、アカデミー、フレンド、プロフィール、コスメを一つにまとめました。次は安定性、モバイルの快適さ、分かりやすい学習を磨きます。", chessNextMilestone: "オンライン対局、アカデミー、交流機能の安定性向上" },
  ko: { chessStage: "4/5단계 · 공개 Beta 0.2.1", chessUpdateTitle: "24일의 GridMate: 플레이 가능한 베타", chessUpdateCopy: "GridMate는 이제 로컬 대국, 비공개 초대, 랭크 매치메이킹, 토너먼트, 컴퓨터, 도전, 아카데미, 친구, 프로필, 꾸미기를 하나로 묶었습니다. 다음 단계는 안정성, 모바일 편의, 더 명확한 학습입니다.", chessNextMilestone: "온라인 대국, 아카데미, 소셜 기능 안정화" },
};

Object.entries(gridMateCompetitiveUpdate).forEach(([code, copy]) => {
  Object.assign(translations[code], copy);
});

const purposeContactTranslations = {
  en: {
    purposeEyebrow: "HOW WE BUILD", purposeTitle: "We do not make speeches. We make games that explain themselves through play.", purposeCopy: "When we say a game has intention, we mean direction, not solemnity. Each prototype starts with one simple question: what should the player feel while playing? From there we choose rules, rhythm, interface, and limits. If something does not make the game clearer, tenser, or more memorable, it does not belong.", purposeClosing: "The idea leads, but fun gets the final word.",
    contactEyebrow: "LET'S TALK", contactTitle: "Have an idea or want to talk?", contactIntro: "Tell us about your proposal, collaboration, or question. We will read your message and reply directly.", contactFormAria: "Contact form", contactNameLabel: "Name", contactEmailLabel: "Email address", contactMessageLabel: "Message", contactPrivacy: "We will use your information only to reply to this message.", contactSubmit: "Send message", contactSuccess: "Thank you. Your message was sent successfully.",
  },
  es: {
    purposeEyebrow: "NUESTRA FORMA", purposeTitle: "No hacemos discursos. Hacemos juegos que se entienden jugando.", purposeCopy: "Cuando decimos que un juego tiene intención, hablamos de dirección, no de solemnidad. Cada prototipo parte de una pregunta sencilla: qué debería sentir la persona al jugar. Desde ahí elegimos reglas, ritmo, interfaz y límites. Si algo no ayuda a que la partida sea más clara, más tensa o más memorable, no entra.", purposeClosing: "La idea manda, pero la diversión tiene la última palabra.",
    contactEyebrow: "HABLEMOS", contactTitle: "¿Tienes una idea o quieres conversar?", contactIntro: "Cuéntanos sobre tu propuesta, colaboración o consulta. Leeremos tu mensaje y te responderemos directamente.", contactFormAria: "Formulario de contacto", contactNameLabel: "Nombre", contactEmailLabel: "Correo electrónico", contactMessageLabel: "Mensaje", contactPrivacy: "Usaremos tus datos únicamente para responder este mensaje.", contactSubmit: "Enviar mensaje", contactSuccess: "Gracias. Tu mensaje fue enviado correctamente.",
  },
  pt: {
    purposeEyebrow: "NOSSA INTENÇÃO", purposeTitle: "A diversão é o começo.", purposeCopy: "Para nós, um jogo feito com intenção é uma experiência criada com um objetivo claro além de entreter. Suas regras, dinâmica, ritmo e design são escolhidos para alcançar algo concreto: conectar pessoas, exercitar decisões, contar uma história ou deixar uma lembrança.", purposeClosing: "O propósito não substitui a diversão: ele lhe dá direção.",
    contactEyebrow: "VAMOS CONVERSAR", contactTitle: "Tem uma ideia ou quer conversar?", contactIntro: "Conte-nos sobre sua proposta, colaboração ou dúvida. Leremos sua mensagem e responderemos diretamente.", contactFormAria: "Formulário de contato", contactNameLabel: "Nome", contactEmailLabel: "E-mail", contactMessageLabel: "Mensagem", contactPrivacy: "Usaremos seus dados apenas para responder a esta mensagem.", contactSubmit: "Enviar mensagem", contactSuccess: "Obrigado. Sua mensagem foi enviada com sucesso.",
  },
  fr: {
    purposeEyebrow: "NOTRE INTENTION", purposeTitle: "Le plaisir n’est que le début.", purposeCopy: "Pour nous, un jeu conçu avec intention est une expérience créée avec un objectif clair au-delà du divertissement. Ses règles, sa dynamique, son rythme et son design sont choisis pour accomplir quelque chose de concret : rapprocher les gens, exercer la prise de décision, raconter une histoire ou laisser un souvenir.", purposeClosing: "L’intention ne remplace pas le plaisir : elle lui donne une direction.",
    contactEyebrow: "PARLONS-EN", contactTitle: "Une idée ou envie d’échanger ?", contactIntro: "Parlez-nous de votre proposition, collaboration ou question. Nous lirons votre message et vous répondrons directement.", contactFormAria: "Formulaire de contact", contactNameLabel: "Nom", contactEmailLabel: "Adresse e-mail", contactMessageLabel: "Message", contactPrivacy: "Nous utiliserons vos données uniquement pour répondre à ce message.", contactSubmit: "Envoyer le message", contactSuccess: "Merci. Votre message a bien été envoyé.",
  },
  de: {
    purposeEyebrow: "UNSERE ABSICHT", purposeTitle: "Spaß ist der Anfang.", purposeCopy: "Für uns ist ein bewusst gestaltetes Spiel ein Erlebnis mit einem klaren Ziel, das über Unterhaltung hinausgeht. Regeln, Dynamik, Tempo und Design werden gewählt, um etwas Konkretes zu bewirken: Menschen zu verbinden, Entscheidungen zu trainieren, eine Geschichte zu erzählen oder eine bleibende Erinnerung zu schaffen.", purposeClosing: "Sinn ersetzt den Spaß nicht: Er gibt ihm eine Richtung.",
    contactEyebrow: "SPRECHEN WIR", contactTitle: "Eine Idee oder Lust auf ein Gespräch?", contactIntro: "Erzähle uns von deinem Vorschlag, einer Zusammenarbeit oder deiner Frage. Wir lesen deine Nachricht und antworten direkt.", contactFormAria: "Kontaktformular", contactNameLabel: "Name", contactEmailLabel: "E-Mail-Adresse", contactMessageLabel: "Nachricht", contactPrivacy: "Wir verwenden deine Daten nur, um auf diese Nachricht zu antworten.", contactSubmit: "Nachricht senden", contactSuccess: "Danke. Deine Nachricht wurde erfolgreich gesendet.",
  },
  it: {
    purposeEyebrow: "LA NOSTRA INTENZIONE", purposeTitle: "Il divertimento è l’inizio.", purposeCopy: "Per noi, un gioco creato con intenzione è un’esperienza con un obiettivo chiaro oltre all’intrattenimento. Regole, dinamiche, ritmo e design vengono scelti per ottenere qualcosa di concreto: connettere le persone, allenare le decisioni, raccontare una storia o lasciare un ricordo.", purposeClosing: "Lo scopo non sostituisce il divertimento: gli dà una direzione.",
    contactEyebrow: "PARLIAMONE", contactTitle: "Hai un’idea o vuoi parlare?", contactIntro: "Raccontaci la tua proposta, collaborazione o domanda. Leggeremo il messaggio e ti risponderemo direttamente.", contactFormAria: "Modulo di contatto", contactNameLabel: "Nome", contactEmailLabel: "Indirizzo e-mail", contactMessageLabel: "Messaggio", contactPrivacy: "Useremo i tuoi dati solo per rispondere a questo messaggio.", contactSubmit: "Invia messaggio", contactSuccess: "Grazie. Il tuo messaggio è stato inviato correttamente.",
  },
  hr: {
    purposeEyebrow: "NAŠA NAMJERA", purposeTitle: "Zabava je početak.", purposeCopy: "Za nas je igra stvorena s namjerom iskustvo s jasnim ciljem koji nadilazi samu zabavu. Pravila, dinamika, ritam i dizajn biraju se kako bi se postiglo nešto konkretno: povezali ljudi, vježbalo odlučivanje, ispričala priča ili ostavila uspomena.", purposeClosing: "Svrha ne zamjenjuje zabavu: ona joj daje smjer.",
    contactEyebrow: "RAZGOVARAJMO", contactTitle: "Imaš ideju ili želiš razgovarati?", contactIntro: "Ispričaj nam o prijedlogu, suradnji ili pitanju. Pročitat ćemo poruku i odgovoriti ti izravno.", contactFormAria: "Obrazac za kontakt", contactNameLabel: "Ime", contactEmailLabel: "E-adresa", contactMessageLabel: "Poruka", contactPrivacy: "Tvoje ćemo podatke koristiti samo za odgovor na ovu poruku.", contactSubmit: "Pošalji poruku", contactSuccess: "Hvala. Tvoja je poruka uspješno poslana.",
  },
  pl: {
    purposeEyebrow: "NASZA INTENCJA", purposeTitle: "Zabawa to początek.", purposeCopy: "Dla nas gra tworzona z intencją to doświadczenie z wyraźnym celem wykraczającym poza rozrywkę. Zasady, dynamika, tempo i projekt są dobierane tak, by osiągnąć coś konkretnego: łączyć ludzi, ćwiczyć podejmowanie decyzji, opowiadać historię lub pozostawiać wspomnienie.", purposeClosing: "Cel nie zastępuje zabawy: nadaje jej kierunek.",
    contactEyebrow: "POROZMAWIAJMY", contactTitle: "Masz pomysł lub chcesz porozmawiać?", contactIntro: "Opowiedz nam o propozycji, współpracy lub pytaniu. Przeczytamy wiadomość i odpowiemy bezpośrednio.", contactFormAria: "Formularz kontaktowy", contactNameLabel: "Imię", contactEmailLabel: "Adres e-mail", contactMessageLabel: "Wiadomość", contactPrivacy: "Użyjemy Twoich danych wyłącznie do odpowiedzi na tę wiadomość.", contactSubmit: "Wyślij wiadomość", contactSuccess: "Dziękujemy. Wiadomość została wysłana.",
  },
  cs: {
    purposeEyebrow: "NÁŠ ZÁMĚR", purposeTitle: "Zábava je začátek.", purposeCopy: "Pro nás je hra vytvořená se záměrem zážitkem s jasným cílem nad rámec zábavy. Pravidla, dynamika, tempo a design volíme tak, aby dosáhly něčeho konkrétního: spojovaly lidi, procvičovaly rozhodování, vyprávěly příběh nebo zanechaly vzpomínku.", purposeClosing: "Účel nenahrazuje zábavu: dává jí směr.",
    contactEyebrow: "PROMLUVME SI", contactTitle: "Máš nápad nebo si chceš promluvit?", contactIntro: "Napiš nám o svém návrhu, spolupráci nebo dotazu. Zprávu si přečteme a odpovíme přímo.", contactFormAria: "Kontaktní formulář", contactNameLabel: "Jméno", contactEmailLabel: "E-mailová adresa", contactMessageLabel: "Zpráva", contactPrivacy: "Tvé údaje použijeme pouze k odpovědi na tuto zprávu.", contactSubmit: "Odeslat zprávu", contactSuccess: "Děkujeme. Zpráva byla úspěšně odeslána.",
  },
  nl: {
    purposeEyebrow: "ONZE INTENTIE", purposeTitle: "Plezier is het begin.", purposeCopy: "Voor ons is een bewust gemaakt spel een ervaring met een duidelijk doel naast vermaak. Regels, dynamiek, tempo en ontwerp worden gekozen om iets concreets te bereiken: mensen verbinden, beslissingen oefenen, een verhaal vertellen of een herinnering achterlaten.", purposeClosing: "Een doel vervangt plezier niet: het geeft er richting aan.",
    contactEyebrow: "LATEN WE PRATEN", contactTitle: "Een idee of zin in een gesprek?", contactIntro: "Vertel ons over je voorstel, samenwerking of vraag. We lezen je bericht en antwoorden rechtstreeks.", contactFormAria: "Contactformulier", contactNameLabel: "Naam", contactEmailLabel: "E-mailadres", contactMessageLabel: "Bericht", contactPrivacy: "We gebruiken je gegevens alleen om op dit bericht te antwoorden.", contactSubmit: "Bericht versturen", contactSuccess: "Bedankt. Je bericht is succesvol verzonden.",
  },
  tr: {
    purposeEyebrow: "NİYETİMİZ", purposeTitle: "Eğlence başlangıçtır.", purposeCopy: "Bizim için niyetle yapılmış bir oyun, eğlencenin ötesinde açık bir hedefle yaratılan deneyimdir. Kurallar, dinamikler, tempo ve tasarım; insanları buluşturmak, karar verme becerisini geliştirmek, bir hikâye anlatmak veya kalıcı bir anı bırakmak için özenle seçilir.", purposeClosing: "Amaç eğlencenin yerini almaz: ona yön verir.",
    contactEyebrow: "KONUŞALIM", contactTitle: "Bir fikrin mi var veya konuşmak mı istiyorsun?", contactIntro: "Önerini, iş birliği fikrini veya sorunu bize anlat. Mesajını okuyup doğrudan yanıtlayacağız.", contactFormAria: "İletişim formu", contactNameLabel: "Ad", contactEmailLabel: "E-posta adresi", contactMessageLabel: "Mesaj", contactPrivacy: "Bilgilerini yalnızca bu mesaja yanıt vermek için kullanacağız.", contactSubmit: "Mesaj gönder", contactSuccess: "Teşekkürler. Mesajın başarıyla gönderildi.",
  },
  ru: {
    purposeEyebrow: "НАШ ЗАМЫСЕЛ", purposeTitle: "Развлечение — это начало.", purposeCopy: "Для нас игра, созданная с намерением, — это опыт с ясной целью помимо развлечения. Правила, динамика, темп и дизайн выбираются так, чтобы добиться конкретного результата: объединить людей, развить принятие решений, рассказать историю или оставить воспоминание.", purposeClosing: "Цель не заменяет удовольствие: она задаёт ему направление.",
    contactEyebrow: "ДАВАЙТЕ ОБСУДИМ", contactTitle: "Есть идея или хотите поговорить?", contactIntro: "Расскажите нам о предложении, сотрудничестве или вопросе. Мы прочитаем сообщение и ответим напрямую.", contactFormAria: "Контактная форма", contactNameLabel: "Имя", contactEmailLabel: "Электронная почта", contactMessageLabel: "Сообщение", contactPrivacy: "Мы используем ваши данные только для ответа на это сообщение.", contactSubmit: "Отправить сообщение", contactSuccess: "Спасибо. Ваше сообщение успешно отправлено.",
  },
  uk: {
    purposeEyebrow: "НАШ ЗАДУМ", purposeTitle: "Розвага — це початок.", purposeCopy: "Для нас гра, створена з наміром, — це досвід із чіткою метою поза розвагою. Правила, динаміка, темп і дизайн обираються, щоб досягти конкретного результату: об’єднати людей, тренувати ухвалення рішень, розповісти історію або залишити спогад.", purposeClosing: "Мета не замінює задоволення: вона надає йому напрям.",
    contactEyebrow: "ПОГОВОРІМО", contactTitle: "Маєте ідею або хочете поспілкуватися?", contactIntro: "Розкажіть нам про пропозицію, співпрацю чи запитання. Ми прочитаємо повідомлення й відповімо безпосередньо.", contactFormAria: "Контактна форма", contactNameLabel: "Ім’я", contactEmailLabel: "Електронна пошта", contactMessageLabel: "Повідомлення", contactPrivacy: "Ми використаємо ваші дані лише для відповіді на це повідомлення.", contactSubmit: "Надіслати повідомлення", contactSuccess: "Дякуємо. Ваше повідомлення успішно надіслано.",
  },
  ar: {
    purposeEyebrow: "غايتنا", purposeTitle: "المتعة هي البداية.", purposeCopy: "بالنسبة إلينا، اللعبة المصممة بقصد هي تجربة لها هدف واضح يتجاوز الترفيه. نختار القواعد والديناميكية والإيقاع والتصميم لتحقيق شيء ملموس: جمع الناس، وتنمية اتخاذ القرار، وسرد قصة، أو ترك ذكرى.", purposeClosing: "الغاية لا تحل محل المتعة، بل تمنحها اتجاهًا.",
    contactEyebrow: "لنتحدث", contactTitle: "لديك فكرة أو ترغب في التحدث؟", contactIntro: "أخبرنا عن اقتراحك أو تعاونك أو سؤالك. سنقرأ رسالتك ونرد عليك مباشرة.", contactFormAria: "نموذج الاتصال", contactNameLabel: "الاسم", contactEmailLabel: "البريد الإلكتروني", contactMessageLabel: "الرسالة", contactPrivacy: "سنستخدم بياناتك فقط للرد على هذه الرسالة.", contactSubmit: "إرسال الرسالة", contactSuccess: "شكرًا لك. تم إرسال رسالتك بنجاح.",
  },
  hi: {
    purposeEyebrow: "हमारा उद्देश्य", purposeTitle: "मनोरंजन तो शुरुआत है।", purposeCopy: "हमारे लिए उद्देश्य के साथ बनाया गया खेल केवल मनोरंजन नहीं, बल्कि एक स्पष्ट लक्ष्य वाला अनुभव है। इसके नियम, गति, ताल और डिज़ाइन किसी ठोस परिणाम के लिए चुने जाते हैं: लोगों को जोड़ना, निर्णय लेने का अभ्यास कराना, कहानी कहना या एक याद छोड़ना।", purposeClosing: "उद्देश्य मनोरंजन की जगह नहीं लेता: उसे दिशा देता है।",
    contactEyebrow: "बात करें", contactTitle: "कोई विचार है या बात करना चाहते हैं?", contactIntro: "अपने प्रस्ताव, सहयोग या सवाल के बारे में बताएं। हम आपका संदेश पढ़कर सीधे जवाब देंगे।", contactFormAria: "संपर्क फ़ॉर्म", contactNameLabel: "नाम", contactEmailLabel: "ईमेल पता", contactMessageLabel: "संदेश", contactPrivacy: "हम आपकी जानकारी का उपयोग केवल इस संदेश का जवाब देने के लिए करेंगे।", contactSubmit: "संदेश भेजें", contactSuccess: "धन्यवाद। आपका संदेश सफलतापूर्वक भेजा गया।",
  },
  zh: {
    purposeEyebrow: "我们的初衷", purposeTitle: "乐趣只是开始。", purposeCopy: "对我们而言，用心制作的游戏不仅为了娱乐，更承载着明确目标。规则、机制、节奏和设计都经过选择，以实现具体价值：连接玩家、锻炼决策、讲述故事或留下难忘回忆。", purposeClosing: "目标不会取代乐趣，而是为乐趣指明方向。",
    contactEyebrow: "联系我们", contactTitle: "有想法，或者想聊聊吗？", contactIntro: "欢迎告诉我们你的提案、合作意向或问题。我们会阅读并直接回复。", contactFormAria: "联系表单", contactNameLabel: "姓名", contactEmailLabel: "电子邮箱", contactMessageLabel: "留言", contactPrivacy: "你的资料仅用于回复本次留言。", contactSubmit: "发送留言", contactSuccess: "谢谢。你的留言已成功发送。",
  },
  ja: {
    purposeEyebrow: "私たちの意図", purposeTitle: "楽しさは始まりです。", purposeCopy: "私たちにとって、意図を持って作るゲームとは、娯楽を超えた明確な目的を持つ体験です。ルール、仕組み、テンポ、デザインを丁寧に選び、人をつなぐ、判断力を磨く、物語を伝える、記憶に残るといった具体的な価値を生み出します。", purposeClosing: "目的は楽しさに代わるものではなく、楽しさに方向を与えます。",
    contactEyebrow: "お話ししましょう", contactTitle: "アイデアやご相談はありますか？", contactIntro: "ご提案、コラボレーション、ご質問をお聞かせください。メッセージを確認し、直接お返事します。", contactFormAria: "お問い合わせフォーム", contactNameLabel: "お名前", contactEmailLabel: "メールアドレス", contactMessageLabel: "メッセージ", contactPrivacy: "入力情報は、このメッセージへの返信にのみ使用します。", contactSubmit: "メッセージを送る", contactSuccess: "ありがとうございます。メッセージを送信しました。",
  },
  ko: {
    purposeEyebrow: "우리의 의도", purposeTitle: "재미는 시작입니다.", purposeCopy: "우리에게 의도를 담아 만든 게임은 단순한 오락을 넘어 분명한 목표를 지닌 경험입니다. 규칙, 구조, 속도, 디자인은 사람을 연결하고, 의사결정을 연습하게 하며, 이야기를 전하거나 기억을 남기는 구체적인 가치를 위해 선택됩니다.", purposeClosing: "목적은 재미를 대신하지 않습니다. 재미에 방향을 더합니다.",
    contactEyebrow: "이야기해요", contactTitle: "아이디어가 있거나 대화하고 싶나요?", contactIntro: "제안, 협업 또는 질문을 알려주세요. 메시지를 읽고 직접 답변드리겠습니다.", contactFormAria: "문의 양식", contactNameLabel: "이름", contactEmailLabel: "이메일 주소", contactMessageLabel: "메시지", contactPrivacy: "입력 정보는 이 메시지에 답변하는 용도로만 사용합니다.", contactSubmit: "메시지 보내기", contactSuccess: "감사합니다. 메시지가 성공적으로 전송되었습니다.",
  },
};

Object.entries(purposeContactTranslations).forEach(([code, copy]) => {
  Object.assign(translations[code], copy);
});

const navigationTranslations = {
  en: { navAria: "Main navigation", navPurpose: "Studio", navProjects: "Projects", navContact: "Contact" },
  es: { navAria: "Navegación principal", navPurpose: "Estudio", navProjects: "Proyectos", navContact: "Contacto" },
  pt: { navAria: "Navegação principal", navPurpose: "Estúdio", navProjects: "Projetos", navContact: "Contato" },
  fr: { navAria: "Navigation principale", navPurpose: "Studio", navProjects: "Projets", navContact: "Contact" },
  de: { navAria: "Hauptnavigation", navPurpose: "Studio", navProjects: "Projekte", navContact: "Kontakt" },
  it: { navAria: "Navigazione principale", navPurpose: "Studio", navProjects: "Progetti", navContact: "Contatti" },
  hr: { navAria: "Glavna navigacija", navPurpose: "Namjera", navProjects: "Projekti", navContact: "Kontakt" },
  pl: { navAria: "Główna nawigacja", navPurpose: "Intencja", navProjects: "Projekty", navContact: "Kontakt" },
  cs: { navAria: "Hlavní navigace", navPurpose: "Záměr", navProjects: "Projekty", navContact: "Kontakt" },
  nl: { navAria: "Hoofdnavigatie", navPurpose: "Studio", navProjects: "Projecten", navContact: "Contact" },
  tr: { navAria: "Ana gezinme", navPurpose: "Niyet", navProjects: "Projeler", navContact: "İletişim" },
  ru: { navAria: "Основная навигация", navPurpose: "Замысел", navProjects: "Проекты", navContact: "Контакты" },
  uk: { navAria: "Основна навігація", navPurpose: "Задум", navProjects: "Проєкти", navContact: "Контакти" },
  ar: { navAria: "التنقل الرئيسي", navPurpose: "غايتنا", navProjects: "المشاريع", navContact: "تواصل معنا" },
  hi: { navAria: "मुख्य नेविगेशन", navPurpose: "उद्देश्य", navProjects: "प्रोजेक्ट", navContact: "संपर्क" },
  zh: { navAria: "主导航", navPurpose: "初衷", navProjects: "项目", navContact: "联系" },
  ja: { navAria: "メインナビゲーション", navPurpose: "意図", navProjects: "プロジェクト", navContact: "お問い合わせ" },
  ko: { navAria: "주요 탐색", navPurpose: "의도", navProjects: "프로젝트", navContact: "문의" },
};

Object.entries(navigationTranslations).forEach(([code, copy]) => {
  Object.assign(translations[code], copy);
});

for (const [code, c] of Object.entries(release061Copy)) {
  Object.assign(translations[code], {
    chessStage: translations[code].chessStage.replace(/0\.\d+\.\d+/g, '0.6.1'),
    chessUpdateTitle: c.title, chessUpdateCopy: c.body, chessNextMilestone: c.next,
    releaseTitle: c.title, releaseBody: c.body, releaseGuests: c.guests,
    releaseLimits: c.limits, releaseEffects: c.effects, releaseBrand: c.brand,
    releaseVideos: c.videos, releaseNext: c.next, releaseWatch: c.watch,
    releaseChannel: c.channel, releaseTrailers: c.trailers, releaseImageAlt: c.imageAlt,
  });
}

for(const [code,c] of Object.entries(playerRelease071)){
 Object.assign(translations[code],{chessStage:translations[code].chessStage.replace(/0\.\d+\.\d+/g,'0.7.1'),chessUpdateTitle:c.title,chessUpdateCopy:c.body,
  release071Title:c.title,release071Body:c.body,release071Play:c.play,release071Tables:c.tables,release071Style:c.style,release071Effects:c.effects,release071Spectate:c.spectate,release071Personalization:c.personalization,release071PublicStyles:c.publicStyles});
}

for (const [code, copy] of Object.entries(release080Copy)) {
  Object.assign(translations[code], {
    chessStage: translations[code].chessStage.replace(/0\.\d+\.\d+/g, '0.8.0'),
    chessUpdateTitle: copy.title,
    chessUpdateCopy: copy.body,
    ...Object.fromEntries(Object.entries(copy).map(([key, value]) => ['release080' + key[0].toUpperCase() + key.slice(1), value])),
  });
}

for (const [code, copy] of Object.entries(release010Copy)) {
  Object.assign(translations[code], {
    chessNextMilestone: copy.next,
    projectCopy: copy.online,
    ...Object.fromEntries(Object.entries(copy).map(([key,value])=>['release010'+key[0].toUpperCase()+key.slice(1),value])),
  });
}

const storageKey = "nokegames.language";
for(const [code,story] of Object.entries(gridmateStory)){
 Object.assign(translations[code],Object.fromEntries(Object.entries(story).map(([key,value])=>['story'+key[0].toUpperCase()+key.slice(1),value])));
}
for (const [code, copy] of Object.entries(release011Copy)) {
  Object.assign(translations[code], {
    chessStage: translations[code].chessStage.replace(/0\.\d+\.\d+/g, '0.11'),
    chessUpdateTitle: copy.title, chessUpdateCopy: copy.body,
    ...Object.fromEntries(Object.entries(copy).map(([key,value])=>['release011'+key[0].toUpperCase()+key.slice(1),value])),
  });
}

const supportedCodes = new Set(languages.map(({ code }) => code));
for(const [code,copy] of Object.entries(donationCopy)){
 Object.assign(translations[code],Object.fromEntries(Object.entries(copy).map(([key,value])=>['donation'+key[0].toUpperCase()+key.slice(1),value])));
}

export function applyLanguage(code, { persist = true } = {}) {
  const language = supportedCodes.has(code) ? code : "en";
  const copy = translations[language];
  const direction = languages.find(({ code: itemCode }) => itemCode === language)?.dir ?? "ltr";

  document.documentElement.lang = language;
  document.documentElement.dir = direction;
  document.title = copy.metaTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) element.textContent = copy[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (copy[key]) element.setAttribute("aria-label", copy[key]);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(element => {
    const value = copy[element.dataset.i18nAlt];
    if (value) element.setAttribute('alt', value);
  });

  const dateFormatter = new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  document.querySelectorAll("time[data-i18n-date]").forEach((element) => {
    const value = element.getAttribute("datetime");
    if (value) element.textContent = dateFormatter.format(new Date(`${value}T00:00:00Z`));
  });

  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (description) description.content = copy.metaDescription;
  if (ogTitle) ogTitle.content = copy.metaTitle;
  if (ogDescription) ogDescription.content = copy.metaDescription;
  if (twitterTitle) twitterTitle.content = copy.metaTitle;
  if (twitterDescription) twitterDescription.content = copy.metaDescription;

  const selector = document.querySelector("#language-select");
  if (selector) selector.value = language;
  if (persist) window.localStorage.setItem(storageKey, language);
}

if (typeof document !== "undefined") {
  const saved = window.localStorage.getItem(storageKey);
  const browserLanguage = window.navigator.language?.split("-")[0];
  const requested = new URLSearchParams(window.location.search).get('lang')?.split('-')[0];
  const initialLanguage = supportedCodes.has(requested) ? requested : supportedCodes.has(saved)
    ? saved
    : supportedCodes.has(browserLanguage)
      ? browserLanguage
      : "en";

  applyLanguage(initialLanguage, { persist: false });
  document.querySelector("#language-select")?.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
  });

  const contactSuccess = document.querySelector("#contact-success");
  if (new URLSearchParams(window.location.search).get("contacto") === "enviado" && contactSuccess) {
    contactSuccess.hidden = false;
    contactSuccess.focus({ preventScroll: true });
  }
}
