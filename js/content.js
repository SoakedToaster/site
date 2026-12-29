/*
  ============================================================
  THIS IS THE FILE YOU EDIT.
  All texts, films, projects and contacts live here. You don't
  need to touch index.html, style.css or main.js.
  ============================================================
*/

window.SITE = {
  name: "Timon McLean",

  // Silent showreel loop behind the hero (no audio, H.264). See README to replace it.
  heroLoop: "media/reel.mp4",            // 1080p, for computers
  heroLoopMobile: "media/reel-720.mp4",  // 720p, lighter, for phones
  heroStill: "media/reel-still.jpg",     // still shown instead to visitors who turn off motion
  // Full showreel with sound, opened full screen by the "Přehrát showreel" button. "" hides the button.
  showreel: "media/showreel.mp4",

  // The "O mně / About" section is switched off for now. Set to true to bring it back.
  showAbout: false,

  contact: {
    email: "ontimclean@gmail.com",
    phone: "+420 601 534 169",
    instagram: "",              // e.g. "https://instagram.com/yourname" (leave "" to hide)
    ico: ""                     // your IČO as OSVČ (leave "" to hide)
  },

  /*
    ============================================================
    FILMS (the "Film" tab). One block per film, in the order shown.
    ============================================================

    slug:   short name without spaces or diacritics. It becomes the film's
            address (yoursite.cz/#film-sousede) and its stills folder.
    stills: put the stills in media/films/<slug>/ and list them here.
            The first three show in the row; all of them show on the film's page.
            16:9 JPGs, about 1600 px wide, under 400 KB each.
    link:   any link: YouTube (plays right on the site), Vimeo, a festival page...
            Leave "" if the film isn't online yet.
    tagline: optional, shown under the title on the film's page.
    Titles and taglines stay in Czech in both languages.
    Empty fields ("") are simply hidden.
  */
  films: [
    {
      slug: "uklizec-bomb",
      title: "Uklízeč bomb",
      year: "2026",
      role: { cs: "Kamera", en: "Director of photography" }, // TODO: check
      runtime: { cs: "", en: "" },
      genre: { cs: "Komedie, ve výrobě", en: "Comedy, in production" },
      link: "",
      linkStatus: "production", // "request" = Na vyžádání, "production" = Ve výrobě
      // Stills from the first ~4 min filmed so far (v0, 1eng). Source: /Volumes/Crucial X9/Uklizec bomb/BOMBAstický film v0 1eng.webm
      // (letterbox crop=1920:1012:0:34; frames picked without burned-in subtitles)
      stills: [
        "media/films/uklizec-bomb/1.jpg",
        "media/films/uklizec-bomb/2.jpg",
        "media/films/uklizec-bomb/3.jpg",
        "media/films/uklizec-bomb/4.jpg",
        "media/films/uklizec-bomb/5.jpg",
        "media/films/uklizec-bomb/6.jpg",
        "media/films/uklizec-bomb/7.jpg",
        "media/films/uklizec-bomb/8.jpg",
        "media/films/uklizec-bomb/9.jpg"
      ],
      synopsis: {
        cs: "Na policii se hlásí jeden nález bomby za druhým a pyrotechnici nestíhají. Do toho chaosu přichází mladý nováček, který hledá pyrotechnické oddělení. Místo něj narazí na starého uklízeče, který tam před dvaceti lety sám pracoval.",
        en: "Bomb reports keep coming in and the bomb squad can't keep up. Into the chaos walks a young recruit looking for the bomb squad department. Instead he runs into an old cleaner who worked there himself twenty years ago."
      },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Režie", en: "Director" }, name: "" },
        { role: { cs: "Kamera", en: "Cinematography" }, name: "Timon McLean" }
      ]
    },
    {
      slug: "grafikuv-tesar",
      title: "Grafikův tesař, tesařův grafik",
      year: "2026",
      role: { cs: "1AC a grip", en: "1AC and grip" },
      runtime: { cs: "", en: "" },
      genre: { cs: "", en: "" },
      link: "",
      linkStatus: "production", // "request" = Na vyžádání, "production" = Ve výrobě
      // DaVinci stills (4K PNG -> 1600px JPG). Source: /Volumes/Crucial X9/portfolko/Grafikuv tesar/drive-download-20261228T094003Z-1-001
      stills: [
        "media/films/grafikuv-tesar/3.jpg",
        "media/films/grafikuv-tesar/2.jpg",
        "media/films/grafikuv-tesar/6.jpg",
        "media/films/grafikuv-tesar/5.jpg",
        "media/films/grafikuv-tesar/1.jpg",
        "media/films/grafikuv-tesar/4.jpg"
      ],
      tagline: {
        cs: "Umělá inteligence, která měla grafikovi usnadnit práci, ho o ni nakonec připraví. On stojí před rozhodnutím, co dál se svým životem.",
        en: "The AI that was meant to make a graphic designer's job easier ends up taking it from him. Now he has to decide what to do with his life."
      },
      synopsis: {
        cs: "Vojta je úspěšný grafik, kterému se ve svém oboru daří. Když do své práce naplno zapojí umělou inteligenci, dokáže být efektivnější a zvládnout mnohem víc zakázek. Brzy ale zjistí, že technologie, která mu měla práci usnadnit, ho o ni může i připravit. Přichází o klienty a finanční jistotu. Své problémy tají před svou přítelkyní Julií a uzavírá se do sebe. Postupně tak přichází nejen o práci, ale i o člověka, který mu byl nejbližší. Úplně na dně se vrací na rodinnou chatu, aby se rozhodl, co dál. Přijme nabídku od svého starého kamaráda ze školy a spolu pracují v úspěšné truhlářské firmě. Mají mnoho zajímavých projektů a Vojta opět začíná žít.",
        en: "Vojta is a successful graphic designer who is doing well in his field. Once he brings AI fully into his work, he becomes more efficient and can take on far more jobs. But he soon finds that the technology meant to make his work easier can also take it away. He loses clients and his financial security. He hides his problems from his girlfriend Julie and shuts himself off. Bit by bit he loses not only his work but also the person closest to him. At rock bottom, he goes back to the family cabin to decide what comes next. He takes up an offer from an old school friend, and together they work at a thriving carpentry business. They have plenty of interesting projects, and Vojta starts to live again."
      },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Režie", en: "Director" }, name: "Marek Jesipčuk" },
        { role: { cs: "Produkce", en: "Producers" }, name: "Adam Šindelář, Nikola Drapalíková" },
        { role: { cs: "Kamera", en: "Cinematography" }, name: "Igor Glinka" },
        { role: { cs: "1AC", en: "1AC" }, name: "Timon McLean" },
        { role: { cs: "Grip", en: "Grip" }, name: "Timon McLean" },
        { role: { cs: "Zvuk", en: "Sound" }, name: "David Singer" },
        { role: { cs: "Střih a VFX", en: "Editing and VFX" }, name: "Marek Jesipčuk" }
      ]
    },
    {
      slug: "sousede",
      title: "Sousedé",
      year: "2026",
      role: { cs: "Kamera", en: "Director of photography" },
      runtime: { cs: "12–15 min", en: "12–15 min" },
      genre: { cs: "Krátký hraný film", en: "Short fiction film" },
      link: "",
      linkStatus: "request", // "request" = Na vyžádání, "production" = Ve výrobě
      stills: [
        "media/films/sousede/1.jpg",
        "media/films/sousede/2.jpg",
        "media/films/sousede/3.jpg",
        "media/films/sousede/4.jpg",
        "media/films/sousede/5.jpg",
        "media/films/sousede/6.jpg",
        "media/films/sousede/7.jpg",
        "media/films/sousede/8.jpg"
      ],
      synopsis: {
        cs: "Starý Bedřich tráví dny stavěním dioramat a přátelí se se sousedem Ivanem, kterého doma trápí hádky s manželkou Klárou a bratr, jenž chce prodat dům po rodičích. Jedné noci Bedřich z okna uvidí, jak soused táhne do tmy něco těžkého zabaleného v koberci. A když ho ráno potká před domem, něco na něm nesedí.",
        en: "Old Bedřich spends his days building dioramas and is friends with his neighbour Ivan, who is caught between fights with his wife Klára and a brother pushing to sell their late parents' house. One night Bedřich sees from his window his neighbour dragging something heavy, wrapped in a rug, into the dark. And when he meets him in front of the house the next morning, something about him isn't right."
      },
      approach: {
        cs: "S režisérem jsem pracoval na vizuálním jazyku filmu. Od kamery po svícení jsme celý film rozzáběrovali ještě předtím, než se natočil první záběr.",
        en: "I worked with the director on the film's visual language. From camera to lighting, we shot-listed the whole film before the first shot was filmed."
      },
      credits: [
        { role: { cs: "Režie a scénář", en: "Written and directed by" }, name: "Jakub Kechner" },
        { role: { cs: "Asistentka režie", en: "Assistant director" }, name: "Johanka Eberlová" },
        { role: { cs: "Kamera", en: "Cinematography" }, name: "Timon McLean" },
        { role: { cs: "Asistentka kamery", en: "Camera assistant" }, name: "Tea Tomancová" },
        { role: { cs: "Zvuk", en: "Sound" }, name: "Lucie Rounová" },
        { role: { cs: "Skript", en: "Script supervisor" }, name: "Ema Sedláčková" },
        { role: { cs: "Klapka", en: "Clapper" }, name: "" }, // TODO: Nell's surname
        { role: { cs: "Catering", en: "Catering" }, name: "Jitka Sedláková" },
        { role: { cs: "Hrají", en: "Cast" }, name: "Ivo Hýbl, Adam Žyla, Tea Tomancová" }
      ]
    },
    {
      slug: "nesamozvany-hrdina",
      title: "Nesamozvaný hrdina",
      year: "2026",
      role: { cs: "Kamera, gaffer a střih", en: "Cinematography, gaffer and edit" },
      runtime: { cs: "14 min", en: "14 min" },
      genre: { cs: "Krátký hraný film, Akademie Michael", en: "Short fiction film, Akademie Michael" },
      link: "",
      linkStatus: "request", // "request" = Na vyžádání, "production" = Ve výrobě
      stills: [
        "media/films/nesamozvany-hrdina/1.jpg",
        "media/films/nesamozvany-hrdina/2.jpg",
        "media/films/nesamozvany-hrdina/3.jpg",
        "media/films/nesamozvany-hrdina/4.jpg",
        "media/films/nesamozvany-hrdina/5.jpg",
        "media/films/nesamozvany-hrdina/6.jpg",
        "media/films/nesamozvany-hrdina/7.jpg"
      ],
      synopsis: {
        cs: "Uprostřed louky stojí úřad, který chrání hodnoty lidstva a spravují ho filozofové. V čekárně sedí klienti ve stejných pláštích, sekretářka Fortisová s každým cinknutím psacího stroje zakládá novou složku a Nesamozvaný hrdina celou dobu mne v kapse předmět, o kterém nikdo neví, co je zač.",
        en: "In the middle of a meadow stands an office that guards the values of humankind, run by philosophers. Clients in identical coats sit in the waiting room, the secretary Fortisová opens a new file with every ding of her typewriter, and the Unappointed Hero keeps turning over something in his pocket that nobody can name."
      },
      approach: {
        cs: "Kameru, světla i střih jsem dělal společně s Matyášem Suchým. Celý úřad stojí venku v krajině mezi průsvitnými závěsy, takže jsme točili v širokoúhlém formátu 2,39:1 a stavěli na přirozeném světle a zlaté hodince. Noční scény jsme nasvítili teplým světlem a část filmu je černobílá.",
        en: "I handled camera, lighting and edit together with Matyáš Suchý. The whole office stands outdoors in the landscape between sheer curtains, so we shot in 2.39:1 scope and built on natural light and golden hour. We lit the night scenes warm, and part of the film is black and white."
      },
      credits: [
        { role: { cs: "Režie", en: "Director" }, name: "Anežka Svobodová" },
        { role: { cs: "Scénář", en: "Screenplay" }, name: "Majda a Anežka Svobodovy" },
        { role: { cs: "Produkce", en: "Producer" }, name: "Diana Parasková" },
        { role: { cs: "Kamera", en: "Cinematography" }, name: "Timon McLean, Matyáš Suchý" },
        { role: { cs: "Gaffer", en: "Gaffer" }, name: "Timon McLean, Matyáš Suchý" },
        { role: { cs: "Střih", en: "Editing" }, name: "Timon McLean, Matyáš Suchý" },
        { role: { cs: "Color grading", en: "Colour grading" }, name: "Matyáš Suchý" },
        { role: { cs: "Mistr zvuku", en: "Sound recordist" }, name: "Alexey Zhovtuk" },
        { role: { cs: "Zvukový design a mix", en: "Sound design and mix" }, name: "Anežka Svobodová, Matyáš Suchý" },
        { role: { cs: "Scéna", en: "Production design" }, name: "Tereza Králová, Adéla Kratochvílová, Lucie Nejedlá" },
        { role: { cs: "Kostýmy", en: "Costumes" }, name: "Tereza Králová, Anežka Svobodová" },
        { role: { cs: "Hudba", en: "Music" }, name: "Chris S. Rhodess" },
        { role: { cs: "Hrají", en: "Cast" }, name: "Matouš Rybák, Josef Kostka, Ema Hradilová, Filip Šesták, Dominik Fukala, Theodor Hnátek, Ondřej Tůma, Kateřina Pipotová" }
      ]
    },
    {
      slug: "zdravo",
      title: "Zdravo!",
      tagline: "„Naučíme vás zachránit život…?“",
      year: "2026",
      role: { cs: "Kamera, scénář a produkce", en: "Cinematography, co-writer and producer" },
      runtime: { cs: "17 min", en: "17 min" },
      genre: { cs: "Tragikomedie", en: "Tragicomedy" },
      link: "",
      linkStatus: "production", // "request" = Na vyžádání, "production" = Ve výrobě
      stills: [
        "media/films/zdravo/1.jpg",
        "media/films/zdravo/2.jpg",
        "media/films/zdravo/3.jpg",
        "media/films/zdravo/4.jpg",
        "media/films/zdravo/5.jpg",
        "media/films/zdravo/6.jpg",
        "media/films/zdravo/7.jpg",
        "media/films/zdravo/8.jpg",
        "media/films/zdravo/9.jpg"
      ],
      synopsis: {
        cs: "Padesátiletý Milan, uťápnutý existenciální filosof plný očekávání, dobíhá pozdě na kurz první pomoci. Čekají tam na něj floutek Jáchym, extrovertní Nikola a lehce nervózní lektor Martin, který se snaží kurz udržet pod kontrolou. S každým cvičením, od Heimlichova manévru přes stabilizovanou polohu až po zastavování tepenního krvácení, je jasnější, že v reálné krizi by tahle skupina neobstála. Dostanou vůbec diplom?",
        en: "Fifty-year-old Milan, a meek existential philosopher full of expectations, arrives late to a first aid course. Waiting for him are Jáchym, a reckless troublemaker, Nikola, an outspoken extrovert, and Martin, a slightly nervous instructor struggling to keep things under control. With every exercise, from the Heimlich manoeuvre and the recovery position to stopping arterial bleeding, it gets clearer that this group wouldn't survive a real emergency. Will they even get their certificates?"
      },
      approach: {
        cs: "Scénář jsem napsal spolu s režisérem Dominickem Rossem a film jsem natáčel. Inspirovala nás přesně komponovaná, strojená režie Wese Andersona a rychlý vizuální humor Edgara Wrighta. Dialogy v kruhu stojí na otáčivých záběrech a film střídá formát 16:9 a 4:3 i barvu s černobílou. Natáčeno na Lumix S5II a Blackmagic Pocket 4K, světla Nanlite.",
        en: "I co-wrote the script with director Dominick Ross and shot the film. We took cues from Wes Anderson's precise, stylised framing and Edgar Wright's fast visual comedy. The circle dialogues are built on rotating shots, and the film switches between 16:9 and 4:3, and between colour and black and white. Shot on a Lumix S5II and a Blackmagic Pocket 4K, lit with Nanlite."
      },
      credits: [
        { role: { cs: "Režie", en: "Director" }, name: "Dominick Ross" },
        { role: { cs: "Scénář", en: "Screenplay" }, name: "Dominick Ross, Timon McLean" },
        { role: { cs: "Produkce", en: "Producers" }, name: "Dominick Ross, Timon McLean" },
        { role: { cs: "Kamera", en: "Cinematography" }, name: "Timon McLean" },
        { role: { cs: "Asistent kamery a B-kamera", en: "Camera assistant and B-camera" }, name: "Ondřej Hájek" },
        { role: { cs: "Gaffer", en: "Gaffer" }, name: "Ondřej Hájek" },
        { role: { cs: "Střih", en: "Editing" }, name: "Ondřej Hájek" },
        { role: { cs: "Color grading a VFX", en: "Colour grading and VFX" }, name: "Ondřej Hájek" },
        { role: { cs: "Asistent střihu", en: "Assistant editor" }, name: "Damián Koucký" },
        { role: { cs: "Asistentka režie", en: "Assistant director" }, name: "Diana Parasková" },
        { role: { cs: "Mistr zvuku", en: "Sound recordist" }, name: "Adam Chvalkovský" },
        { role: { cs: "Asistenti zvuku", en: "Sound assistants" }, name: "Jan Albl, Laura Gardner, Laura Bomsdorfová" },
        { role: { cs: "Hudba", en: "Music" }, name: "Matěj Marek" },
        { role: { cs: "Asistentky produkce", en: "Production assistants" }, name: "Laura Bartůňková, Viktorie Tůmová, Karolína Prepslová" },
        { role: { cs: "Klapka a skript", en: "Clapper and script supervisor" }, name: "Mariana Holá" },
        { role: { cs: "Make-up", en: "Make-up" }, name: "Katka Brucknerová, Gaia Melíšková" },
        { role: { cs: "SFX", en: "SFX" }, name: "Karolína Svatková" },
        { role: { cs: "Rekvizity", en: "Props" }, name: "Dominick Ross, Timon McLean" },
        { role: { cs: "Sociální sítě", en: "Social media" }, name: "Tadeáš Trs, Laura Bartůňková" },
        { role: { cs: "Grafika", en: "Graphics" }, name: "Tadeáš Trs" },
        { role: { cs: "Plakát", en: "Poster" }, name: "" }, // TODO: Nikola's surname (@niks_is_alive)
        { role: { cs: "Hrají", en: "Cast" }, name: "Milan Enčev (Milan), Ondřej Stupka (zdravotník Martin), Mikuláš Matoušek (Jáchym), Amelie Lavaud (Nikola), Libor Korman (Korman)" },
        { role: { cs: "Komparz", en: "Extras" }, name: "Elisa Yasmin, Antonio Luciano, Viktorie Tůmová, Karolína Prepslová, Ema Kollárová" }
      ]
    }
  ],

  /*
    VIDEOS (the "Videa" tab): weddings, music videos, podcasts...
    Works like the films: each project is a tile, and clicking it opens a page.
    The FIRST project is shown big under the heading "Nejnovější práce",
    so keep your newest piece at the top.

    slug:   short name, no spaces or diacritics (address: yoursite.cz/#prace-svatba)
    stills: put them in media/work/<slug>/. The first one is the tile picture,
            unless you set thumb: "media/work/<slug>/thumb.jpg" for a different tile picture.
    link:   YouTube (plays on the site) or any other link. "" = not online.
    about:  what the project is. approach: what you did. Empty texts are hidden.
    production: optional, e.g. "ANYMANE.PRODUCTIONS" (shown in the facts row).
    heroFocus: optional, e.g. "50% 0%" to keep the top of the first still in the big image (and the tile, if there is no thumb).
    episodes: optional list for a series: { title, youtube (video ID), length }.
              Shown as a clickable episode list; each one plays on the site.
  */
  projects: [
    {
      slug: "svatba",
      title: "Terka & Dan",
      year: "2026",
      type: { cs: "Svatební film", en: "Wedding film" },
      role: { cs: "Kamera a střih", en: "Camera and edit" },
      production: "ANYMANE.PRODUCTIONS",
      link: "",
      // Full film (v7), hosted on the site: 1280x536 (letterbox cropped), about 69 MB.
      // Source: /Volumes/Crucial X9/12.9 Svatba Dominik/render/svatba v7.mov (crop=1920:804:0:138)
      video: "media/work/svatba/video.mp4",
      heroFocus: "32% 30%",   // keeps both faces in the narrow phone crop
      stills: [
        "media/work/svatba/1.jpg",
        "media/work/svatba/2.jpg",
        "media/work/svatba/3.jpg",
        "media/work/svatba/4.jpg",
        "media/work/svatba/5.jpg",
        "media/work/svatba/6.jpg",
        "media/work/svatba/7.jpg",
        "media/work/svatba/8.jpg",
        "media/work/svatba/9.jpg"
      ],
      about: {
        cs: "Svatební film Terky a Dana, který jsme natočili pro ANYMANE.PRODUCTIONS. Celý den od přípravy přes obřad pod širým nebem a novomanželské fotky v krajině až po večerní oslavu, natočený na dvě kamery.",
        en: "Terka and Dan's wedding film, made for ANYMANE.PRODUCTIONS. The whole day, from getting ready through the open-air ceremony and portraits out in the landscape to the evening party, shot on two cameras."
      },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera A", en: "Camera A" }, name: "Timon McLean" },
        { role: { cs: "Kamera B", en: "Camera B" }, name: "Dominick Ross" },
        { role: { cs: "Střih", en: "Editing" }, name: "Timon McLean" },
        { role: { cs: "Produkce", en: "Production" }, name: "ANYMANE.PRODUCTIONS" }
      ]
    },
    {
      slug: "canvas",
      title: "CANVAS",
      year: "2026",
      type: { cs: "Promo video", en: "Promo video" },
      role: { cs: "Kamera a střih", en: "Camera and edit" }, // TODO: check
      link: "", // TODO: add the link once it's online
      // Hosted on the site (720p, about 10.5 MB). Source: /Volumes/Crucial X9/Dad promo video/exports/Promo v6.mp4
      video: "media/work/canvas/video.mp4",
      stills: [
        "media/work/canvas/1.jpg",
        "media/work/canvas/2.jpg",
        "media/work/canvas/3.jpg",
        "media/work/canvas/4.jpg",
        "media/work/canvas/5.jpg",
        "media/work/canvas/6.jpg",
        "media/work/canvas/7.jpg",
        "media/work/canvas/8.jpg",
        "media/work/canvas/9.jpg"
      ],
      about: { cs: "Promo video pro podcast Canvas.", en: "Promo video for the Canvas podcast." },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" },
        { role: { cs: "Střih", en: "Edit" }, name: "Timon McLean" },
        { role: { cs: "Dron", en: "Drone" }, name: "Timon McLean" }
      ]
    },
    {
      slug: "avant-alpa",
      title: "Avant-alpa", // TODO: song title?
      year: "2026",
      type: { cs: "Hudební klip, rozpracovaný", en: "Music video, work in progress" },
      role: { cs: "Kamera A", en: "Camera A" },
      link: "",
      // Unfinished, so stills only (no play button). Source: /Volumes/Crucial X9/portfolko/alpa.mp4
      // (2.39:1 letterbox; stills: crop=1920:800:0:140, gamma 0.84 to match how it looks in DaVinci / QuickTime on the Mac)
      stills: [
        "media/work/avant-alpa/1.jpg",
        "media/work/avant-alpa/2.jpg",
        "media/work/avant-alpa/3.jpg",
        "media/work/avant-alpa/4.jpg",
        "media/work/avant-alpa/5.jpg",
        "media/work/avant-alpa/6.jpg",
        "media/work/avant-alpa/7.jpg",
        "media/work/avant-alpa/8.jpg",
        "media/work/avant-alpa/9.jpg"
      ],
      about: { cs: "", en: "" },
      approach: { cs: "", en: "" },
      // From the end credits of the cut.
      credits: [
        { role: { cs: "Režie", en: "Director" }, name: "Dominick Ross" },
        { role: { cs: "Kamera A", en: "Camera A" }, name: "Timon McLean" },
        { role: { cs: "Kamera B", en: "Camera B" }, name: "Matyáš Suchý" },
        { role: { cs: "Asistentka režie", en: "Assistant director" }, name: "Diayana" },
        { role: { cs: "Klapka", en: "Clapper" }, name: "Mariana Holá" },
        { role: { cs: "Maskérky a SFX", en: "Make-up and SFX" }, name: "Rin Pento, Gaia Melíšková" },
        { role: { cs: "Gaffer", en: "Gaffer" }, name: "Matyáš Sadil" },
        { role: { cs: "Catering", en: "Catering" }, name: "Eva McLean" },
        { role: { cs: "Výpomoc", en: "Crew assistant" }, name: "Yura Kapliuchenko" },
        { role: { cs: "Hrají", en: "Cast" }, name: "Jáchym Allen, Matouš Fiala" }
      ]
    },
    {
      slug: "zase-stoji-na-krabici",
      title: "Zase stojí na krabici",
      year: "2024",
      type: { cs: "Aftermovie", en: "Aftermovie" },
      role: { cs: "Kamera a střih", en: "Camera and edit" }, // TODO: check
      link: "",
      // Hosted on the site (720p, about 12 MB), plays in the site's own player.
      video: "media/work/zase-stoji-na-krabici/video.mp4",
      stills: [
        "media/work/zase-stoji-na-krabici/1.jpg",
        "media/work/zase-stoji-na-krabici/2.jpg",
        "media/work/zase-stoji-na-krabici/3.jpg",
        "media/work/zase-stoji-na-krabici/4.jpg",
        "media/work/zase-stoji-na-krabici/5.jpg",
        "media/work/zase-stoji-na-krabici/6.jpg",
        "media/work/zase-stoji-na-krabici/7.jpg",
        "media/work/zase-stoji-na-krabici/8.jpg",
        "media/work/zase-stoji-na-krabici/9.jpg"
      ],
      about: { cs: "Krátký aftermovie z koncertu pražské kapely P/\\ST v Liberci z roku 2024.", en: "A short aftermovie from Prague band P/\\ST's concert in Liberec, 2024." },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" },
        { role: { cs: "Střih", en: "Edit" }, name: "Timon McLean" }
      ]
    },
    {
      slug: "nostra-2024",
      title: "Nostra 2024",
      year: "2024",
      type: { cs: "Aftermovie", en: "Aftermovie" },
      role: { cs: "Kamera a střih", en: "Camera and edit" }, // TODO: check
      link: "",
      // Hosted on the site (720p, about 4.5 MB), plays in the site's own player.
      video: "media/work/nostra-2024/video.mp4",
      stills: [
        "media/work/nostra-2024/1.jpg",
        "media/work/nostra-2024/2.jpg",
        "media/work/nostra-2024/3.jpg",
        "media/work/nostra-2024/4.jpg",
        "media/work/nostra-2024/5.jpg",
        "media/work/nostra-2024/6.jpg",
        "media/work/nostra-2024/7.jpg",
        "media/work/nostra-2024/8.jpg",
        "media/work/nostra-2024/9.jpg"
      ],
      about: { cs: "Krátký koncertní aftermovie pro pražskou kapelu Nostra.", en: "A short concert aftermovie for the Prague band Nostra." },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" },
        { role: { cs: "Střih", en: "Edit" }, name: "Timon McLean" }
      ]
    },
    {
      slug: "varmint",
      title: "Varmint",
      year: "2025",
      type: { cs: "Promo módní značky a vertikální videa pro Instagram", en: "Fashion brand promo and vertical Instagram videos" },
      role: { cs: "Kamera a střih", en: "Camera and edit" },
      production: "",
      link: "https://www.instagram.com/p/DRw5EX3jGoP/",
      thumb: "media/work/varmint/thumb.jpg", // tile picture: the first frame of the promo
      heroFocus: "50% 0%", // which part of the first still stays visible in the big image (top here, so heads aren't cut)
      stills: [
        "media/work/varmint/1.jpg",
        "media/work/varmint/2.jpg",
        "media/work/varmint/3.jpg",
        "media/work/varmint/4.jpg",
        "media/work/varmint/5.jpg",
        "media/work/varmint/6.jpg",
        "media/work/varmint/7.jpg",
        "media/work/varmint/8.jpg",
        "media/work/varmint/9.jpg"
      ],
      about: {
        cs: "Krátké promo pro módní značku Varmint a několik vertikálních videí pro její Instagram. Mikiny a fleecy z kolekce v ulicích kolem Vltavské mezi graffiti a v ateliérových portrétech, s rámečkem staré filmové kamery.",
        en: "A short promo for the fashion brand Varmint and a few vertical videos for its Instagram. Hoodies and fleeces from the collection among the graffiti around Vltavská and in studio portraits, framed like old film footage."
      },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" },
        { role: { cs: "Střih", en: "Editing" }, name: "Timon McLean, Iveta Wittnerová" },
        { role: { cs: "Klient", en: "Client" }, name: "Varmint" }
      ]
    },
    {
      slug: "skoly",
      title: "Jak bylo dnes ve škole?",
      year: "", // TODO: when you shot it
      type: { cs: "Dokumentární série, 11 dílů", en: "Documentary series, 11 episodes" },
      role: { cs: "Kamera a střih", en: "Camera and edit" },
      production: "Remmark Studios",
      link: "https://www.youtube.com/watch?v=Pthj-_xaLcY",
      stills: [], // TODO: media/work/skoly/1.jpg... (until then the tile uses the YouTube thumbnail)
      about: {
        cs: "Série krátkých dokumentů, kterou Remmark Studios natočilo pro Národní pedagogický institut ČR. Každý díl navštěvuje jednu školu, od mateřské školy v Praze po základní a střední školy v Kroměříži, Karlových Varech, Liberci nebo Vrchlabí, a ukazuje, jak učitelé a žáci pracují s digitálními technologiemi, mediální výchovou a propojováním předmětů.",
        en: "A series of short documentaries made by Remmark Studios for the Czech National Pedagogical Institute (NPI). Each episode visits one school, from a kindergarten in Prague to primary and secondary schools in Kroměříž, Karlovy Vary, Liberec or Vrchlabí, and shows how teachers and pupils work with digital technology, media education and cross-subject teaching."
      },
      approach: {
        cs: "Celou sérii jsem natáčel na lokacích na vlastní techniku a všech jedenáct dílů jsem sestříhal. Kromě kladení otázek v rozhovorech bylo všechno na mně, od nastavení kamery po finální střih.",
        en: "I shot the whole series on location on my own kit and edited all eleven episodes. Apart from asking the interview questions, everything was on me, from setting up the camera to the final cut."
      },
      episodes: [
        { title: "Digitální kultura školy: Když technologie dávají smysl", youtube: "Pthj-_xaLcY", length: "7:11" },
        { title: "Digitální kompetence v mateřských školách: MŠ Kytlická", youtube: "jBJRE05Sv40", length: "2:47" },
        { title: "Digitální kompetence u žáků se specifickými vzdělávacími potřebami: ZŠ Kroměříž", youtube: "F1orIHzOTl4", length: "4:26" },
        { title: "Mediální výchova: SOŠ Karlovy Vary", youtube: "u_Fm-reJ0cM", length: "3:56" },
        { title: "Propojování předmětů: ZŠ Kraslice", youtube: "W54eSCYaW-8", length: "2:13" },
        { title: "Digitální kompetence a spolupráce: ZŠ a MŠ Střílky", youtube: "VUJyDXRcQeY", length: "5:46" },
        { title: "Umění digitálně: ZŠ Veselí nad Lužnicí", youtube: "7RvdeYIF0bc", length: "4:57" },
        { title: "Pokročilá digitalizace: ZŠ a MŠ Dr. E. Beneše Čakovice", youtube: "Isx90gzJMEM", length: "4:34" },
        { title: "Školu měníme společně: ZŠ Mráčkova", youtube: "Kks267lzUmw", length: "5:12" },
        { title: "AI a digitální budoucnost: ZŠ Lesní Liberec", youtube: "0Utvbgk8EzU", length: "5:30" },
        { title: "Digitalizace napříč předměty: ZŠ Vrchlabí", youtube: "fxigRvTpCgI", length: "5:36" }
      ],
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" },
        { role: { cs: "Střih", en: "Editing" }, name: "Timon McLean" },
        { role: { cs: "Rozhovory", en: "Interviews" }, name: "Vojtěch Marcín" },
        { role: { cs: "Produkce", en: "Production" }, name: "Remmark Studios" },
        { role: { cs: "Zadavatel", en: "Client" }, name: "Národní pedagogický institut ČR" }
      ]
    },
    {
      slug: "hudebni-klip",
      hidden: true, // placeholder: remove this line once it has stills or a video
      title: { cs: "Hudební klip", en: "Music video" }, // TODO: song / artist name
      year: "",
      type: { cs: "Hudební klip", en: "Music video" },
      role: { cs: "Kamera", en: "Camera" },
      link: "",
      stills: ["media/work/hudebni-klip/1.jpg", "media/work/hudebni-klip/2.jpg", "media/work/hudebni-klip/3.jpg"],
      about: { cs: "", en: "" },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" }
      ]
    },
    {
      slug: "podcasty",
      hidden: true, // placeholder: remove this line once it has stills or a video
      title: { cs: "Podcasty", en: "Podcasts" },
      year: "",
      type: { cs: "Vícekamerové natáčení podcastů", en: "Multi-camera podcast shoots" },
      role: { cs: "Kamera a střih", en: "Camera and edit" },
      link: "",
      stills: ["media/work/podcasty/1.jpg", "media/work/podcasty/2.jpg", "media/work/podcasty/3.jpg"],
      about: { cs: "", en: "" },
      approach: { cs: "", en: "" },
      credits: [
        { role: { cs: "Kamera", en: "Camera" }, name: "Timon McLean" }
      ]
    }
  ],

  /*
    REELS (the "Reels" tab): vertical 9:16 videos, shown as phone-shaped tiles.
    They play muted when you hover over them; a click opens them with sound.

    video:  the reel itself, in media/reels/ (MP4, 720x1280, a few MB; see README)
    poster: a still shown before the video loads (media/reels/<slug>.jpg)
    link:   optional Instagram / TikTok link, shown under the tile
  */
  reels: [
    {
      slug: "prvni-hvezda",
      title: "První hvězda",
      type: { cs: "Reel z premiéry filmu", en: "Film premiere reel" },
      role: { cs: "Kamera (střih: tým PRVNÍ HVĚZDA)", en: "Camera (edit: PRVNÍ HVĚZDA team)" },
      year: "2026",
      video: "media/reels/prvni-hvezda.mp4",
      poster: "media/reels/prvni-hvezda.jpg",
      link: "https://www.instagram.com/p/DgP-Czotzk1/"
    },
    {
      slug: "daniel",
      title: { cs: "Osobní trenér MMA", en: "Personal MMA coach" },
      type: { cs: "Promo reel", en: "Promo reel" },
      role: { cs: "Kamera a střih", en: "Camera and edit" }, // TODO: check
      year: "2025",
      video: "media/reels/daniel.mp4",
      poster: "media/reels/daniel.jpg",
      link: "https://www.instagram.com/reel/DP9ZOqMDFbE/"
    },
    {
      slug: "budejce",
      title: "Budějce.cz",
      type: { cs: "Série krátkých videí pro Facebook, Remmark Studios", en: "Facebook short-video series, Remmark Studios" },
      role: { cs: "Kamera a střih", en: "Camera and edit" }, // TODO: check
      year: "", // TODO
      // A series: the tile shows the first video, the player steps through all of them.
      // Videos 2-6 are Facebook downloads (360x640); swap in the original exports if you find them.
      episodes: [
        { title: { cs: "Naučná stezka Dubičný potok", en: "Dubičný potok nature trail" }, video: "media/reels/budejce/1.mp4", poster: "media/reels/budejce/1.jpg" },
        { title: { cs: "Punč vs. svařák", en: "Punch vs. mulled wine" }, video: "media/reels/budejce/2.mp4", poster: "media/reels/budejce/2.jpg" },
        { title: { cs: "Budějce z paluby", en: "Budějce from the deck" }, video: "media/reels/budejce/3.mp4", poster: "media/reels/budejce/3.jpg" },
        { title: { cs: "Vzhůru na Vodárenskou věž", en: "Up the Water Tower" }, video: "media/reels/budejce/4.mp4", poster: "media/reels/budejce/4.jpg" },
        { title: { cs: "Masné krámy v novém kabátě", en: "Masné krámy, renovated" }, video: "media/reels/budejce/5.mp4", poster: "media/reels/budejce/5.jpg" },
        { title: { cs: "ČEZ Areál Vltava", en: "ČEZ Areál Vltava" }, video: "media/reels/budejce/6.mp4", poster: "media/reels/budejce/6.jpg" }
      ],
      link: "https://www.facebook.com/Budejce/reels/"
    },
    {
      slug: "apme",
      title: "APME",
      type: { cs: "Promo pro umělecký kolektiv", en: "Promo for an art collective" },
      role: { cs: "Kamera a střih", en: "Camera and edit" }, // TODO: check
      year: "2026",
      video: "media/reels/apme.mp4",
      poster: "media/reels/apme.jpg",
      link: "https://www.instagram.com/p/DdJ-5_NIP_U/"
    },
    {
      slug: "varmint",
      title: "Varmint",
      type: { cs: "Instagram módní značky", en: "Fashion brand Instagram" },
      role: { cs: "Kamera a střih", en: "Camera and edit" },
      year: "2025",
      // A series of three vertical videos; two are on Instagram, one was never posted.
      episodes: [
        { title: { cs: "Šití", en: "Sewing" }, video: "media/reels/varmint/1.mp4", poster: "media/reels/varmint/1.jpg" },
        { title: { cs: "Figurka", en: "The figure" }, video: "media/reels/varmint/2.mp4", poster: "media/reels/varmint/2.jpg" },
        { title: { cs: "Samolepky", en: "Stickers" }, video: "media/reels/varmint/3.mp4", poster: "media/reels/varmint/3.jpg" }
      ],
      link: "https://www.instagram.com/reel/DR4R5WRjH1t/" // other one: https://www.instagram.com/reel/DR2SVPxDL77/
    }
  ],

  /*
    ALSO WORKED ON: text-only credits under the "Videa" grid,
    for work you can't show as a video (TV shows, jobs under NDA...).
    Leave the list empty ([]) to hide the whole block.
  */
  credits: [
    {
      title: "Svět motorů",
      detail: { cs: "Dokumentární TV pořad, Nova Action", en: "Documentary TV show, Nova Action" },
      role: { cs: "Kamera a střih", en: "Camera and edit" },
      year: "" // e.g. "2025–2026"
    }
  ],

  // Gear, shown in the About section (when showAbout is true).
  gear: [
    { label: { cs: "Kamera", en: "Camera" }, value: { cs: "Lumix S5II (vlastní), Sony FX3", en: "Lumix S5II (own kit), Sony FX3" } },
    { label: { cs: "Točil jsem také na", en: "Also shot on" }, value: { cs: "RED, Blackmagic, Canon, Nikon", en: "RED, Blackmagic, Canon, Nikon" } },
    { label: { cs: "Pohyb", en: "Movement" }, value: { cs: "Gimbal, steadicam, dolly, z ruky", en: "Gimbal, steadicam, dolly, handheld" } },
    { label: { cs: "Zvuk", en: "Sound" }, value: { cs: "Rode Wireless Pro", en: "Rode Wireless Pro" } },
    { label: { cs: "Střih a barvy", en: "Edit and colour" }, value: { cs: "DaVinci Resolve", en: "DaVinci Resolve" } },
    { label: { cs: "Jazyky", en: "Languages" }, value: { cs: "Čeština a angličtina, obojí rodilý mluvčí", en: "Czech and English, both native" } }
  ],

  // Interface texts.
  text: {
    cs: {
      pageTitle: "Timon McLean | Kameraman a střihač, Praha",
      metaDescription: "Timon McLean, kameraman, grip a střihač v Praze. Krátké filmy, hudební klipy, svatby, reklamy a televize.",
      navFilm: "Film",
      navOther: "Videa",
      navReels: "Reels",
      navAbout: "O mně",
      navContact: "Kontakt",
      role: "Kameraman, grip a střihač v Praze",
      lead: "Stejně dobře se cítím při rychlém natáčení v terénu jako při pečlivém skládání každého záběru. Televize, videoklipy, krátké filmy i reklama.",
      workTitle: "Práce",
      tabFilm: "Film",
      tabOther: "Videa",
      tabReels: "Reels",
      latestWork: "Nejnovější práce",
      backWork: "Zpět na videa",
      prevProject: "Předchozí projekt",
      nextProject: "Další projekt",
      playVideo: "Přehrát video",
      playShowreel: "Přehrát showreel",
      aboutProject: "O projektu",
      typeLabel: "Typ",
      productionLabel: "Produkce",
      episodesTitle: "Díly",
      openProject: "Otevřít",
      creditsTitle2: "Také jsem pracoval na",
      position: "Pozice ve štábu",
      linkLabel: "Odkaz",
      linkNone: "Zatím není online",
      linkRequest: "Na vyžádání",
      linkProduction: "Ve výrobě",
      linkYouTube: "Na YouTube",
      linkVimeo: "Na Vimeu",
      linkOther: "Online",
      openFilm: "Otevřít film",
      play: "Přehrát",
      comingSoon: "Video brzy",
      back: "Zpět na filmy",
      playFilm: "Přehrát film",
      openLink: "Otevřít odkaz",
      openInstagram: "Zobrazit na Instagramu",
      openFacebook: "Zobrazit na Facebooku",
      seriesCount: "{n} videí",
      seriesCountFew: "{n} videa",
      prevVideo: "Předchozí",
      nextVideo: "Další",
      year: "Rok",
      runtime: "Délka",
      genre: "Žánr",
      myRole: "Moje pozice",
      synopsisTitle: "O filmu",
      approachTitle: "Moje práce",
      creditsTitle: "Štáb",
      stillsTitle: "Fotky z filmu",
      prevFilm: "Předchozí film",
      nextFilm: "Další film",
      aboutTitle: "O mně",
      bio: [
        "Jsem kameraman a střihač z Prahy. Na pořadu Svět motorů pro Nova Action jsem dělal kameru i střih, tedy rychlé natáčení bez druhé šance a hotový díl v termínu.",
        "Na studentských a nezávislých filmech obvykle dělám kameru: steadicam, dolly, stativ i z ruky. S kamarádem vedu ANYMANE.PRODUCTIONS, kde točíme krátké filmy, klipy a svatby.",
        "Rád se přidám k seriálu, filmu, reklamě nebo jednomu natáčecímu dni."
      ],
      gearTitle: "Technika",
      contactTitle: "Kontakt",
      contactLead: "Máte projekt, natáčecí den nebo klip? Napište mi.",
      phone: "Telefon",
      instagram: "Instagram",
      ico: "IČO",
      close: "Zavřít video",
      langLabel: "Jazyk"
    },
    en: {
      pageTitle: "Timon McLean | Camera operator and editor, Prague",
      metaDescription: "Timon McLean, camera operator, grip and editor in Prague. Short films, music videos, weddings, commercials and TV.",
      navFilm: "Film",
      navOther: "Videos",
      navReels: "Reels",
      navAbout: "About",
      navContact: "Contact",
      role: "Camera operator, grip and editor in Prague",
      lead: "Equally at home shooting fast in the field and carefully composing every single frame. TV, music videos, short films and commercials.",
      workTitle: "Work",
      tabFilm: "Film",
      tabOther: "Videos",
      tabReels: "Reels",
      latestWork: "Latest work",
      backWork: "Back to videos",
      prevProject: "Previous project",
      nextProject: "Next project",
      playVideo: "Play video",
      playShowreel: "Play showreel",
      aboutProject: "About the project",
      typeLabel: "Type",
      productionLabel: "Production",
      episodesTitle: "Episodes",
      openProject: "Open",
      creditsTitle2: "Also worked on",
      position: "Crew position",
      linkLabel: "Link",
      linkNone: "Not online yet",
      linkRequest: "On request",
      linkProduction: "In production",
      linkYouTube: "On YouTube",
      linkVimeo: "On Vimeo",
      linkOther: "Online",
      openFilm: "Open film",
      play: "Play",
      comingSoon: "Video coming soon",
      back: "Back to films",
      playFilm: "Play film",
      openLink: "Open link",
      openInstagram: "View on Instagram",
      openFacebook: "View on Facebook",
      seriesCount: "{n} videos",
      seriesCountFew: "{n} videos",
      prevVideo: "Previous",
      nextVideo: "Next",
      year: "Year",
      runtime: "Runtime",
      genre: "Genre",
      myRole: "My position",
      synopsisTitle: "About the film",
      approachTitle: "My work",
      creditsTitle: "Crew",
      stillsTitle: "Stills",
      prevFilm: "Previous film",
      nextFilm: "Next film",
      aboutTitle: "About",
      bio: [
        "I'm a camera operator and editor based in Prague. On Svět motorů for Nova Action I handled both camera and edit: fast run-and-gun shooting with no second takes, and finished episodes on deadline.",
        "On student and independent films I usually work as DOP, on steadicam, dolly, tripod and handheld. With a friend I run ANYMANE.PRODUCTIONS, where we make short films, music videos and weddings.",
        "I'm happy to join a series, a film, a commercial or a single shoot day."
      ],
      gearTitle: "Gear",
      contactTitle: "Contact",
      contactLead: "Got a project, a shoot day or a music video? Write to me.",
      phone: "Phone",
      instagram: "Instagram",
      ico: "Company ID",
      close: "Close video",
      langLabel: "Language"
    }
  }
};

// Projects marked hidden: true are left off the site.
window.SITE.projects = window.SITE.projects.filter(function (p) { return !p.hidden; });
