/*
 * What this site remembers: the one list of everything psychedelicsinrecovery.github.io keeps on a visitor's device, by its
 * real name in the browser's storage, and every word on the card the cookie in the corner opens. The pattern
 * and its two rules: my-template patterns/the-cookie/README.md.
 *
 * Everything here is kept by the welcome kit (arrival/arrival.js, 1.6), which this site shares with its record
 * of changes. Before this site keeps anything new, the name goes here first, and
 *   python3 -I cookie/check-remembers.py .
 * must still print ok. Other sites at this address were read on 12 December 2026.
 */
window.REMEMBERS = {
  prefix: "pir-",
  address: "psychedelicsinrecovery.github.io",
  items: [
    {
      key: "pir-arrival",
      shown: false,
      name: "Your light and motion",
      text: "The light, motion and contrast you chose, reading mode and the size of the words, and which of this address's welcomes you have seen, so each page arrives the way you left it."
    },
    {
      key: "pir-arrival:visits",
      shown: false,
      name: "Your last visit",
      text: "When pages here were last opened on this device, and what was new then, so the header can show what is new since."
    },
    {
      key: "pir-arrival:langnote:*",
      store: "session",
      shown: false,
      name: "A note already given",
      text: "That this visit has been told once that a page's own words are not translated yet. Kept in this tab only, until it closes."
    },
    {
      key: "pir-theme",
      name: "Light or dark, for the desks",
      text: "The same light as above, in the one word the desks read, “dark” or “light”, so a desk opens in the light you chose here.",
      shown: true
    }
  ],
  answer: {
    key: "pir-arrival:remember",
    shown: true,
    name: "Your answer",
    text: "Kept only if you ask this site not to remember: the one word “no”. While it is there, the site keeps nothing else."
  },
  beside: [
    {
      title: "Shared with the record of changes",
      lead: "The record of changes at this address wears the same welcome kit, so the items above are kept by its pages too, and they follow the same answer. Its welcome and this site's are kept apart: seeing one never hides the other."
    },
    {
      title: "Other pages at this address",
      lead: "The reading room and the procedures at this address keep nothing. The desks wear the same welcome kit and read the light above; the A.L.E.X. desk also keeps a sign-in if you sign in there (alex-web-session). The gallery, the convention pages and the committees' pages are their own sites. What they keep beyond the items above is not on this list yet, and the button here does not clear it. The calendar (/calendar/) keeps one thing, the view you last chose there (pir-calendar-view), and reads the light above; it says so in its own foot and forgets it from there, and the button here clears it too."
    }
  ],
  writers: {
    "arrival/arrival.js": "the welcome kit (1.7): keeps the items above, and nothing after “no” or with Global Privacy Control",
    "arrival/org.js": {
      what: "PIR's own settings for the kit: carries the light between this site and the desks, and keeps nothing after “no” or with Global Privacy Control",
      keys: [
        "pir-arrival",
        "pir-theme"
      ]
    }
  },
  loadsFrom: [
    {
      host: "fonts.googleapis.com",
      what: "the stylesheet for the typefaces"
    },
    {
      host: "fonts.gstatic.com",
      what: "the typeface files"
    },
    {
      host: "cdn.jsdelivr.net",
      what: "the icon set (Phosphor), and on the giving and pledge pages the wallet kit and the signature check, when used"
    },
    {
      host: "github.com",
      what: "the pictures of the people who made changes, when the welcome guide shows them"
    },
    {
      host: "avatars.githubusercontent.com",
      what: "the same pictures: GitHub sends the browser here for them"
    }
  ],
  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    lead: "Everything this site keeps is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: "Only files come from the addresses above. Your browser asks them for the files as it would for any page, so they can see that a page asked. On the giving and pledge pages, the wallet tools load only when you press to connect a wallet or check a signature, and a wallet then talks to its own services. Nothing else is sent: there are no trackers, no analytics and no forms, and no cookies are set. The cookie in the corner is a drawing.",
    ask: "Ask this site not to remember",
    asked: "Done. The site has cleared everything above, and from now on it keeps only your answer. Every visit starts in the site's own light, and its welcome is offered once a visit.",
    standing: "This site has been asked not to remember. It keeps only your answer.",
    undo: "Let this site remember again",
    undone: "The site remembers again: your light and motion as they stand now.",
    signal: "This browser sends the Global Privacy Control signal. The site takes that as the same answer: it has cleared everything above and keeps nothing, not even the answer. Every visit starts in the site's own light, and its welcome is offered once a visit."
  },
  /* The card in the site's other languages (pass two, 13 December 2026). Written with an AI's help and not yet
     read by someone who speaks each as their own, like the kit's own words (reviewed: false). */
  i18n: {
    es: {
      words: {
        label: "Lo que este sitio recuerda",
        title: "Lo que este sitio recuerda",
        lead: "Todo lo que este sitio guarda se guarda en este dispositivo, en el almacenamiento propio de este navegador, con los nombres de abajo. No hay nada más.",
        sent: "De las direcciones de arriba solo llegan archivos. Tu navegador se los pide como lo haría con cualquier página, así que pueden ver que una página los pidió. En las páginas para donar y para el compromiso, las herramientas de la billetera se cargan solo cuando pulsas para conectar una billetera o comprobar una firma, y la billetera habla entonces con sus propios servicios. No se envía nada más: no hay rastreadores, ni analítica, ni formularios, y no se guarda ninguna cookie. La galleta del rincón es un dibujo.",
        ask: "Pedir a este sitio que no recuerde",
        asked: "Hecho. El sitio ha borrado todo lo de arriba y, desde ahora, solo guarda tu respuesta. Cada visita empieza con la luz propia del sitio, y su bienvenida se ofrece una vez por visita.",
        standing: "Se ha pedido a este sitio que no recuerde. Solo guarda tu respuesta.",
        undo: "Dejar que este sitio vuelva a recordar",
        undone: "El sitio vuelve a recordar: tu luz y tu movimiento tal como están ahora.",
        signal: "Este navegador envía la señal Global Privacy Control. El sitio la toma como la misma respuesta: ha borrado todo lo de arriba y no guarda nada, ni siquiera la respuesta. Cada visita empieza con la luz propia del sitio, y su bienvenida se ofrece una vez por visita."
      },
      items: {
        "pir-arrival": { name: "Tu luz y tu movimiento", text: "La luz, el movimiento y el contraste que elegiste, el modo de lectura y el tamaño de las letras, y cuáles de las bienvenidas de esta dirección ya viste, para que cada página llegue como la dejaste." },
        "pir-arrival:visits": { name: "Tu última visita", text: "Cuándo se abrieron por última vez páginas de aquí en este dispositivo, y qué era nuevo entonces, para que el encabezado muestre lo que es nuevo desde entonces." },
        "pir-arrival:langnote:*": { name: "Un aviso ya dado", text: "Que en esta visita ya se avisó una vez de que el texto propio de una página aún no está traducido. Se guarda solo en esta pestaña, hasta que se cierre." },
        "pir-theme": { name: "Claro u oscuro, para los escritorios", text: "La misma luz de arriba, en la única palabra que leen los escritorios, “dark” o “light”, para que un escritorio se abra con la luz que elegiste aquí." },
        "pir-arrival:remember": { name: "Tu respuesta", text: "Se guarda solo si pides a este sitio que no recuerde: la única palabra “no”. Mientras esté ahí, el sitio no guarda nada más." }
      },
      loadsFrom: {
        "fonts.googleapis.com": "la hoja de estilo de las tipografías",
        "fonts.gstatic.com": "los archivos de las tipografías",
        "cdn.jsdelivr.net": "el juego de íconos (Phosphor) y, en las páginas para donar y para el compromiso, el kit de la billetera y la comprobación de firmas, cuando se usan",
        "github.com": "las fotos de las personas que hicieron cambios, cuando la guía de bienvenida las muestra",
        "avatars.githubusercontent.com": "las mismas fotos: GitHub envía al navegador aquí por ellas"
      },
      beside: [
        { title: "Compartido con el registro de cambios", lead: "El registro de cambios de esta dirección usa el mismo kit de bienvenida, así que sus páginas también guardan lo de arriba, y siguen la misma respuesta. Su bienvenida y la de este sitio se guardan por separado: ver una nunca oculta la otra." },
        { title: "Otras páginas de esta dirección", lead: "La sala de lectura y los procedimientos de esta dirección no guardan nada. Los escritorios usan el mismo kit de bienvenida y leen la luz de arriba; el escritorio A.L.E.X. también guarda una sesión iniciada si inicias sesión allí (alex-web-session). La galería, las páginas de la convención y las de los comités son sitios propios. Lo que guardan aparte de lo de arriba todavía no está en esta lista, y el botón de aquí no lo borra. El calendario (/calendar/) guarda una sola cosa, la vista que elegiste allí por última vez (pir-calendar-view), y lee la luz de arriba; lo dice en su propio pie y la olvida desde allí, y el botón de aquí también la borra." }
      ]
    },
    pt: {
      words: {
        label: "O que este site lembra",
        title: "O que este site lembra",
        lead: "Tudo o que este site guarda fica neste aparelho, no armazenamento do próprio navegador, com os nomes abaixo. Não há mais nada.",
        sent: "Das direções acima só vêm arquivos. O seu navegador os pede como faria com qualquer página, então elas podem ver que uma página pediu. Nas páginas de doação e de compromisso, as ferramentas da carteira só carregam quando você aperta para conectar uma carteira ou conferir uma assinatura, e a carteira então fala com os próprios serviços. Nada mais é enviado: não há rastreadores, nem análise, nem formulários, e nenhum cookie é gravado. O biscoito no canto é um desenho.",
        ask: "Pedir a este site que não lembre",
        asked: "Pronto. O site apagou tudo o que está acima e, de agora em diante, só guarda a sua resposta. Cada visita começa na luz própria do site, e as boas-vindas aparecem uma vez por visita.",
        standing: "Pediram a este site que não lembre. Ele só guarda a sua resposta.",
        undo: "Deixar este site lembrar de novo",
        undone: "O site lembra de novo: a sua luz e o seu movimento como estão agora.",
        signal: "Este navegador envia o sinal Global Privacy Control. O site o entende como a mesma resposta: apagou tudo o que está acima e não guarda nada, nem a resposta. Cada visita começa na luz própria do site, e as boas-vindas aparecem uma vez por visita."
      },
      items: {
        "pir-arrival": { name: "A sua luz e o seu movimento", text: "A luz, o movimento e o contraste que você escolheu, o modo de leitura e o tamanho das letras, e quais boas-vindas deste endereço você já viu, para que cada página chegue como você a deixou." },
        "pir-arrival:visits": { name: "A sua última visita", text: "Quando as páginas daqui foram abertas pela última vez neste aparelho, e o que era novo então, para que o cabeçalho mostre o que há de novo desde aquela vez." },
        "pir-arrival:langnote:*": { name: "Um aviso já dado", text: "Que nesta visita já se avisou uma vez que o texto próprio de uma página ainda não está traduzido. Fica só nesta aba, até ela ser fechada." },
        "pir-theme": { name: "Claro ou escuro, para as mesas", text: "A mesma luz de cima, na única palavra que as mesas leem, “dark” ou “light”, para que uma mesa abra na luz que você escolheu aqui." },
        "pir-arrival:remember": { name: "A sua resposta", text: "Guardada só se você pedir a este site que não lembre: a única palavra “no” (não, em inglês). Enquanto ela estiver ali, o site não guarda mais nada." }
      },
      loadsFrom: {
        "fonts.googleapis.com": "a folha de estilo das fontes",
        "fonts.gstatic.com": "os arquivos das fontes",
        "cdn.jsdelivr.net": "o conjunto de ícones (Phosphor) e, nas páginas de doação e de compromisso, o kit da carteira e a conferência de assinaturas, quando usados",
        "github.com": "as fotos das pessoas que fizeram mudanças, quando o guia de boas-vindas as mostra",
        "avatars.githubusercontent.com": "as mesmas fotos: o GitHub manda o navegador buscá-las aqui"
      },
      beside: [
        { title: "Compartilhado com o registro de mudanças", lead: "O registro de mudanças deste endereço usa o mesmo kit de boas-vindas, então as páginas dele também guardam o que está acima, e seguem a mesma resposta. As boas-vindas dele e as deste site ficam separadas: ver uma nunca esconde a outra." },
        { title: "Outras páginas deste endereço", lead: "A sala de leitura e os procedimentos deste endereço não guardam nada. As mesas usam o mesmo kit de boas-vindas e leem a luz de cima; a mesa A.L.E.X. também guarda uma sessão aberta se você entrar lá (alex-web-session). A galeria, as páginas da convenção e as dos comitês são sites próprios. O que eles guardam além do que está acima ainda não está nesta lista, e o botão daqui não apaga. O calendário (/calendar/) guarda uma só coisa, a vista que você escolheu ali por último (pir-calendar-view), e lê a luz de cima; diz isso no próprio rodapé e a esquece de lá, e o botão daqui também a apaga." }
      ]
    },
    fr: {
      words: {
        label: "Ce que ce site retient",
        title: "Ce que ce site retient",
        lead: "Tout ce que ce site garde est gardé sur cet appareil, dans le stockage propre à ce navigateur, sous les noms ci-dessous. Il n'y a rien d'autre.",
        sent: "Des adresses ci-dessus ne viennent que des fichiers. Votre navigateur les leur demande comme pour n'importe quelle page, elles peuvent donc voir qu'une page les a demandés. Sur les pages de don et d'engagement, les outils du portefeuille ne se chargent que lorsque vous appuyez pour connecter un portefeuille ou vérifier une signature, et le portefeuille parle alors à ses propres services. Rien d'autre n'est envoyé : ni traceurs, ni statistiques, ni formulaires, et aucun cookie n'est déposé. Le cookie dans le coin est un dessin.",
        ask: "Demander à ce site de ne rien retenir",
        asked: "C'est fait. Le site a effacé tout ce qui est ci-dessus et, désormais, ne garde que votre réponse. Chaque visite commence dans la lumière propre au site, et son accueil est proposé une fois par visite.",
        standing: "On a demandé à ce site de ne rien retenir. Il ne garde que votre réponse.",
        undo: "Laisser ce site retenir à nouveau",
        undone: "Le site retient à nouveau : votre lumière et votre mouvement tels qu'ils sont maintenant.",
        signal: "Ce navigateur envoie le signal Global Privacy Control. Le site le prend comme la même réponse : il a effacé tout ce qui est ci-dessus et ne garde rien, pas même la réponse. Chaque visite commence dans la lumière propre au site, et son accueil est proposé une fois par visite."
      },
      items: {
        "pir-arrival": { name: "Votre lumière et votre mouvement", text: "La lumière, le mouvement et le contraste que vous avez choisis, le mode lecture et la taille du texte, et les accueils de cette adresse que vous avez déjà vus, pour que chaque page arrive comme vous l'avez laissée." },
        "pir-arrival:visits": { name: "Votre dernière visite", text: "Quand des pages d'ici ont été ouvertes pour la dernière fois sur cet appareil, et ce qui était nouveau alors, pour que l'en-tête montre ce qui est nouveau depuis." },
        "pir-arrival:langnote:*": { name: "Une note déjà donnée", text: "Que cette visite a déjà été prévenue une fois que le texte propre à une page n'est pas encore traduit. Gardé dans cet onglet seulement, jusqu'à sa fermeture." },
        "pir-theme": { name: "Clair ou sombre, pour les bureaux", text: "La même lumière que ci-dessus, dans le seul mot que lisent les bureaux, « dark » ou « light », pour qu'un bureau s'ouvre dans la lumière choisie ici." },
        "pir-arrival:remember": { name: "Votre réponse", text: "Gardée seulement si vous demandez à ce site de ne rien retenir : le seul mot « no » (non, en anglais). Tant qu'il est là, le site ne garde rien d'autre." }
      },
      loadsFrom: {
        "fonts.googleapis.com": "la feuille de style des polices",
        "fonts.gstatic.com": "les fichiers des polices",
        "cdn.jsdelivr.net": "le jeu d'icônes (Phosphor) et, sur les pages de don et d'engagement, le kit du portefeuille et la vérification des signatures, quand on s'en sert",
        "github.com": "les photos des personnes qui ont fait des changements, quand le guide d'accueil les montre",
        "avatars.githubusercontent.com": "les mêmes photos : GitHub y renvoie le navigateur pour les chercher"
      },
      beside: [
        { title: "Partagé avec le registre des changements", lead: "Le registre des changements de cette adresse porte le même kit d'accueil, ses pages gardent donc aussi ce qui est ci-dessus, et suivent la même réponse. Son accueil et celui de ce site sont gardés à part : voir l'un ne cache jamais l'autre." },
        { title: "Autres pages à cette adresse", lead: "La salle de lecture et les procédures de cette adresse ne gardent rien. Les bureaux portent le même kit d'accueil et lisent la lumière ci-dessus ; le bureau A.L.E.X. garde aussi une connexion si vous vous y connectez (alex-web-session). La galerie, les pages de la convention et celles des comités sont des sites à part. Ce qu'ils gardent en plus de ce qui est ci-dessus n'est pas encore sur cette liste, et le bouton d'ici ne l'efface pas. Le calendrier (/calendar/) garde une seule chose, la vue choisie en dernier (pir-calendar-view), et lit la lumière ci-dessus ; il le dit dans son propre pied de page et l'oublie de là, et le bouton d'ici l'efface aussi." }
      ]
    },
    de: {
      words: {
        label: "Was diese Seite sich merkt",
        title: "Was diese Seite sich merkt",
        lead: "Alles, was diese Seite aufbewahrt, liegt auf diesem Gerät, im eigenen Speicher dieses Browsers, unter den Namen unten. Sonst gibt es nichts.",
        sent: "Von den Adressen oben kommen nur Dateien. Dein Browser fragt sie danach wie bei jeder Seite, sie können also sehen, dass eine Seite gefragt hat. Auf den Seiten zum Spenden und zur Zusage laden die Werkzeuge der Wallet erst, wenn du drückst, um eine Wallet zu verbinden oder eine Signatur zu prüfen, und die Wallet spricht dann mit ihren eigenen Diensten. Sonst wird nichts gesendet: keine Tracker, keine Statistik, keine Formulare, und es wird kein Cookie gesetzt. Der Keks in der Ecke ist eine Zeichnung.",
        ask: "Diese Seite bitten, sich nichts zu merken",
        asked: "Erledigt. Die Seite hat alles oben gelöscht und bewahrt von jetzt an nur deine Antwort auf. Jeder Besuch beginnt im eigenen Licht der Seite, und ihre Begrüßung wird einmal pro Besuch angeboten.",
        standing: "Diese Seite wurde gebeten, sich nichts zu merken. Sie bewahrt nur deine Antwort auf.",
        undo: "Diese Seite wieder merken lassen",
        undone: "Die Seite merkt sich wieder etwas: dein Licht und deine Bewegung, so wie sie jetzt sind.",
        signal: "Dieser Browser sendet das Signal Global Privacy Control. Die Seite nimmt es als dieselbe Antwort: Sie hat alles oben gelöscht und bewahrt nichts auf, nicht einmal die Antwort. Jeder Besuch beginnt im eigenen Licht der Seite, und ihre Begrüßung wird einmal pro Besuch angeboten."
      },
      items: {
        "pir-arrival": { name: "Dein Licht und deine Bewegung", text: "Das Licht, die Bewegung und der Kontrast, die du gewählt hast, der Lesemodus und die Schriftgröße, und welche Begrüßungen dieser Adresse du schon gesehen hast, damit jede Seite so ankommt, wie du sie verlassen hast." },
        "pir-arrival:visits": { name: "Dein letzter Besuch", text: "Wann Seiten von hier zuletzt auf diesem Gerät geöffnet wurden und was damals neu war, damit die Kopfzeile zeigen kann, was seitdem neu ist." },
        "pir-arrival:langnote:*": { name: "Ein schon gegebener Hinweis", text: "Dass dieser Besuch einmal darauf hingewiesen wurde, dass der eigene Text einer Seite noch nicht übersetzt ist. Nur in diesem Tab gespeichert, bis er geschlossen wird." },
        "pir-theme": { name: "Hell oder dunkel, für die Schreibtische", text: "Dasselbe Licht wie oben, in dem einen Wort, das die Schreibtische lesen, „dark“ oder „light“, damit ein Schreibtisch in dem Licht öffnet, das du hier gewählt hast." },
        "pir-arrival:remember": { name: "Deine Antwort", text: "Nur gespeichert, wenn du diese Seite bittest, sich nichts zu merken: das eine Wort „no“ (englisch für nein). Solange es da ist, bewahrt die Seite nichts anderes auf." }
      },
      loadsFrom: {
        "fonts.googleapis.com": "das Stylesheet für die Schriften",
        "fonts.gstatic.com": "die Schriftdateien",
        "cdn.jsdelivr.net": "der Symbolsatz (Phosphor) und auf den Seiten zum Spenden und zur Zusage das Wallet-Kit und die Signaturprüfung, wenn sie benutzt werden",
        "github.com": "die Bilder der Menschen, die Änderungen gemacht haben, wenn der Begrüßungs-Leitfaden sie zeigt",
        "avatars.githubusercontent.com": "dieselben Bilder: GitHub schickt den Browser dafür hierher"
      },
      beside: [
        { title: "Geteilt mit dem Verzeichnis der Änderungen", lead: "Das Verzeichnis der Änderungen an dieser Adresse trägt dasselbe Begrüßungs-Kit, seine Seiten bewahren also auch das oben Genannte auf und folgen derselben Antwort. Seine Begrüßung und die dieser Seite werden getrennt gehalten: Die eine zu sehen, verbirgt nie die andere." },
        { title: "Andere Seiten an dieser Adresse", lead: "Der Lesesaal und die Verfahren an dieser Adresse bewahren nichts auf. Die Schreibtische tragen dasselbe Begrüßungs-Kit und lesen das Licht oben; der Schreibtisch A.L.E.X. bewahrt außerdem eine Anmeldung auf, wenn du dich dort anmeldest (alex-web-session). Die Galerie, die Seiten des Kongresses und die der Ausschüsse sind eigene Seiten. Was sie über das oben Genannte hinaus aufbewahren, steht noch nicht auf dieser Liste, und der Knopf hier löscht es nicht. Der Kalender (/calendar/) bewahrt nur eines auf, die zuletzt gewählte Ansicht (pir-calendar-view), und liest das Licht von oben; er sagt das in seiner eigenen Fußzeile und vergisst es von dort aus, und der Knopf hier löscht es ebenfalls." }
      ]
    }
  }
};
