// Office lessons, in English and French: documents, spreadsheets and
// presentations. Same format as lessons.js. They teach LibreOffice first
// (it is free) and say when Microsoft Office works the same way.
//
// `studio` names the Workshop tool that goes with the lesson.

export const OFFICE_LESSONS = [
  {
    id: "office-suite",
    track: "office",
    icon: "office",
    minutes: 15,
    title: { en: "Office software, and a free choice", fr: "Les logiciels de bureautique, et un choix gratuit" },
    goal: {
      en: "Name the three main office tools, and know why LibreOffice is a good free choice.",
      fr: "Nommer les trois grands outils de bureautique, et savoir pourquoi LibreOffice est un bon choix gratuit.",
    },
    sections: [
      {
        title: { en: "What is an office suite?", fr: "Qu'est-ce qu'une suite bureautique ?" },
        body: {
          en: "An office suite is a group of apps that work together for school and for work. Almost every office, school and shop in the world uses one.\nIt has three main tools.\n- A word processor, for writing letters, homework and reports.\n- A spreadsheet, for counting and working with numbers in a table.\n- A presentation tool, for showing your ideas to a group, one screen at a time.",
          fr: "Une suite bureautique est un groupe d'applications qui travaillent ensemble pour l'école et pour le travail. Presque tous les bureaux, les écoles et les magasins du monde en utilisent une.\nElle a trois grands outils.\n- Un traitement de texte, pour écrire des lettres, des devoirs et des rapports.\n- Un tableur, pour compter et travailler avec des nombres dans un tableau.\n- Un outil de présentation, pour montrer tes idées à un groupe, un écran à la fois.",
        },
      },
      {
        title: { en: "Same tools, different names", fr: "Les mêmes outils, des noms différents" },
        body: {
          en: "Different companies make office suites. The tools do the same jobs, but they have different names.\n- Writing: LibreOffice Writer, or Microsoft Word.\n- Numbers: LibreOffice Calc, or Microsoft Excel.\n- Presentations: LibreOffice Impress, or Microsoft PowerPoint.\nGoogle also has Docs, Sheets and Slides. They run in the web browser, so they need the internet.",
          fr: "Plusieurs entreprises fabriquent des suites bureautiques. Les outils font le même travail, mais ils portent des noms différents.\n- Écrire : LibreOffice Writer, ou Microsoft Word.\n- Les nombres : LibreOffice Calc, ou Microsoft Excel.\n- Les présentations : LibreOffice Impress, ou Microsoft PowerPoint.\nGoogle propose aussi Docs, Sheets et Slides. Ils fonctionnent dans le navigateur web, donc ils ont besoin d'Internet.",
        },
      },
      {
        title: { en: "Why we suggest LibreOffice", fr: "Pourquoi nous conseillons LibreOffice" },
        body: {
          en: "Microsoft Office costs money every year. LibreOffice is free, for everyone, forever. We suggest it for your lab and for home.\n- It costs nothing.\n- It works with no internet.\n- It runs well on old computers.\n- It comes in French and in English.\n- The law allows you to copy it onto every computer in the lab, and to give it to a friend.\nWhat you learn is not lost. The buttons and menus are almost the same in both, so when you learn Writer you also learn Word.",
          fr: "Microsoft Office coûte de l'argent chaque année. LibreOffice est gratuit, pour tout le monde, pour toujours. Nous le conseillons pour ta salle et pour la maison.\n- Il ne coûte rien.\n- Il fonctionne sans Internet.\n- Il marche bien sur les vieux ordinateurs.\n- Il existe en français et en anglais.\n- La loi te permet de le copier sur tous les ordinateurs de la salle, et de le donner à un ami.\nCe que tu apprends n'est pas perdu. Les boutons et les menus sont presque les mêmes dans les deux, alors quand tu apprends Writer, tu apprends aussi Word.",
        },
      },
      {
        title: { en: "File types", fr: "Les types de fichiers" },
        body: {
          en: "The letters at the end of a file name show its type.\n- LibreOffice saves documents as .odt, spreadsheets as .ods and presentations as .odp.\n- Microsoft Office uses .docx, .xlsx and .pptx.\nLibreOffice can open Microsoft files. To save one for a friend who uses Word, open the File menu, choose Save As, and pick the Word type.\nTo share work that nobody should change, export it as a PDF. A PDF looks the same on every computer and phone.",
          fr: "Les lettres à la fin du nom d'un fichier montrent son type.\n- LibreOffice enregistre les documents en .odt, les feuilles de calcul en .ods et les présentations en .odp.\n- Microsoft Office utilise .docx, .xlsx et .pptx.\nLibreOffice peut ouvrir les fichiers Microsoft. Pour en enregistrer un pour un ami qui utilise Word, ouvre le menu Fichier, choisis Enregistrer sous, puis le type Word.\nPour partager un travail que personne ne doit modifier, exporte-le en PDF. Un PDF a le même aspect sur tous les ordinateurs et les téléphones.",
        },
      },
    ],
    words: [
      { term: { en: "Office suite", fr: "Suite bureautique" }, def: { en: "A group of apps for writing, numbers and presentations.", fr: "Un groupe d'applications pour écrire, compter et présenter." } },
      { term: { en: "LibreOffice", fr: "LibreOffice" }, def: { en: "A free office suite that works with no internet.", fr: "Une suite bureautique gratuite qui fonctionne sans Internet." } },
      { term: { en: "Free software", fr: "Logiciel libre" }, def: { en: "Software that everyone may use, copy and share.", fr: "Un logiciel que tout le monde peut utiliser, copier et partager." } },
      { term: { en: "PDF", fr: "PDF" }, def: { en: "A file type for sharing. It looks the same everywhere.", fr: "Un type de fichier pour partager. Il a le même aspect partout." } },
    ],
    activity: {
      title: { en: "Find the three tools", fr: "Trouve les trois outils" },
      steps: {
        en: [
          "Open the Start menu and look for LibreOffice. If it is not there, ask your teacher.",
          "Open Writer, then Calc, then Impress. Say what each one is for.",
          "In Writer, open the File menu and find Save As. Look at the list of file types.",
          "Close the three apps without saving.",
        ],
        fr: [
          "Ouvre le menu Démarrer et cherche LibreOffice. S'il n'est pas là, demande à ton enseignant.",
          "Ouvre Writer, puis Calc, puis Impress. Dis à quoi sert chacun.",
          "Dans Writer, ouvre le menu Fichier et trouve Enregistrer sous. Regarde la liste des types de fichiers.",
          "Ferme les trois applications sans enregistrer.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "Which tool do you use to work with numbers in a table?", fr: "Quel outil utilises-tu pour travailler avec des nombres dans un tableau ?" },
        options: { en: ["A word processor", "A presentation tool", "A spreadsheet"], fr: ["Un traitement de texte", "Un outil de présentation", "Un tableur"] },
        answer: 2,
        why: { en: "A spreadsheet, like Calc or Excel, is made for numbers.", fr: "Un tableur, comme Calc ou Excel, est fait pour les nombres." },
      },
      {
        q: { en: "Why is LibreOffice a good choice for a school lab?", fr: "Pourquoi LibreOffice est-il un bon choix pour une salle d'école ?" },
        options: {
          en: ["It is free and works with no internet", "It only works online", "It must be bought again every year"],
          fr: ["Il est gratuit et fonctionne sans Internet", "Il ne marche qu'en ligne", "Il faut le racheter chaque année"],
        },
        answer: 0,
        why: { en: "It costs nothing, and it can be copied onto every computer.", fr: "Il ne coûte rien, et on peut le copier sur tous les ordinateurs." },
      },
      {
        q: { en: "LibreOffice Writer does the same job as…", fr: "LibreOffice Writer fait le même travail que…" },
        options: { en: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint"], fr: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint"] },
        answer: 1,
        why: { en: "Writer and Word are both word processors.", fr: "Writer et Word sont tous les deux des traitements de texte." },
      },
    ],
  },

  {
    id: "writer-word",
    track: "office",
    studio: "write",
    icon: "page",
    minutes: 20,
    title: { en: "Documents: Writer and Word", fr: "Les documents : Writer et Word" },
    goal: {
      en: "Give a document a title, headings and lists, add a picture or a table, and export it as a PDF.",
      fr: "Donner à un document un titre, des sous-titres et des listes, ajouter une image ou un tableau, et l'exporter en PDF.",
    },
    sections: [
      {
        title: { en: "Titles and headings", fr: "Titres et sous-titres" },
        body: {
          en: "A good document is easy to read at a glance. Titles and headings show the reader what each part is about.\nDo not just make the text big. Use styles. In LibreOffice Writer, click in your title line, then open the style box at the top left and choose Title. For the name of each part, choose Heading 1.\nWord has the same styles, in a row at the top of the window. With styles, all your headings look the same, and you can change them all at once.",
          fr: "Un bon document se lit facilement d'un coup d'œil. Les titres et les sous-titres montrent au lecteur de quoi parle chaque partie.\nNe te contente pas d'agrandir le texte. Utilise les styles. Dans LibreOffice Writer, clique dans la ligne de ton titre, puis ouvre la case des styles en haut à gauche et choisis Titre principal. Pour le nom de chaque partie, choisis Titre 1.\nWord a les mêmes styles, dans une rangée en haut de la fenêtre. Avec les styles, tous tes titres se ressemblent, et tu peux les changer tous d'un seul coup.",
        },
      },
      {
        title: { en: "Lists", fr: "Les listes" },
        body: {
          en: "A list is easier to read than a long sentence.\n- Use a bullet list when the order does not matter, like things to bring to school.\n- Use a numbered list when the order matters, like the steps of a recipe.\nClick the bullet or number button in the toolbar, then type. Press [[Enter]] for the next item. Press [[Enter]] twice to leave the list. The buttons look the same in Writer and in Word.",
          fr: "Une liste se lit plus facilement qu'une longue phrase.\n- Utilise une liste à puces quand l'ordre ne compte pas, comme les choses à apporter à l'école.\n- Utilise une liste numérotée quand l'ordre compte, comme les étapes d'une recette.\nClique sur le bouton des puces ou des numéros dans la barre d'outils, puis tape. Appuie sur [[Entrée]] pour l'élément suivant. Appuie deux fois sur [[Entrée]] pour sortir de la liste. Les boutons sont les mêmes dans Writer et dans Word.",
        },
      },
      {
        title: { en: "Line up and give space", fr: "Aligner et aérer" },
        body: {
          en: "Four buttons line up your text: left, centre, right and justified. Normal text sits on the left. A title often looks good in the centre.\nLeave space so the page can breathe. Press [[Enter]] once to start a new paragraph. Do not press the space bar many times to move text: use the alignment buttons or the [[Tab]] key.\nTo change the page itself, open the Format menu and choose Page Style in Writer, or the Layout tab in Word. There you can turn the page sideways or change the margins.",
          fr: "Quatre boutons alignent ton texte : à gauche, au centre, à droite et justifié. Le texte normal reste à gauche. Un titre est souvent joli au centre.\nLaisse de l'espace pour que la page respire. Appuie une fois sur [[Entrée]] pour commencer un nouveau paragraphe. N'appuie pas plusieurs fois sur la barre d'espace pour déplacer du texte : utilise les boutons d'alignement ou la touche [[Tab]].\nPour changer la page elle-même, ouvre le menu Format et choisis Style de page dans Writer, ou l'onglet Mise en page dans Word. Là, tu peux tourner la page sur le côté ou changer les marges.",
        },
      },
      {
        title: { en: "Pictures, tables and PDF", fr: "Images, tableaux et PDF" },
        body: {
          en: "The Insert menu adds things that are not text.\n- Insert, then Image, adds a picture from your folder. Drag a corner to make it smaller or bigger.\n- Table, then Insert Table, adds a grid. A table is good for a timetable or a price list. Press [[Tab]] to jump to the next box.\nWhen your document is finished, save it. Then open the File menu and choose Export as PDF. In Word, choose Save As and pick PDF. Now anyone can read or print it.",
          fr: "Le menu Insertion ajoute ce qui n'est pas du texte.\n- Insertion, puis Image, ajoute une image de ton dossier. Tire un coin pour la rendre plus petite ou plus grande.\n- Tableau, puis Insérer un tableau, ajoute une grille. Un tableau est pratique pour un emploi du temps ou une liste de prix. Appuie sur [[Tab]] pour passer à la case suivante.\nQuand ton document est fini, enregistre-le. Ensuite, ouvre le menu Fichier et choisis Exporter au format PDF. Dans Word, choisis Enregistrer sous, puis PDF. Maintenant, tout le monde peut le lire ou l'imprimer.",
        },
      },
    ],
    words: [
      { term: { en: "Heading", fr: "Titre (sous-titre)" }, def: { en: "A short line that names a part of a document.", fr: "Une courte ligne qui donne le nom d'une partie du document." } },
      { term: { en: "Style", fr: "Style" }, def: { en: "A ready-made look for text, such as Title or Heading 1.", fr: "Un aspect tout prêt pour le texte, comme Titre principal ou Titre 1." } },
      { term: { en: "Bullet list", fr: "Liste à puces" }, def: { en: "A list where each item starts with a dot.", fr: "Une liste où chaque élément commence par un point." } },
      { term: { en: "Align", fr: "Aligner" }, def: { en: "Line text up on the left, the centre or the right.", fr: "Placer le texte à gauche, au centre ou à droite." } },
    ],
    activity: {
      title: { en: "A poster for your school", fr: "Une affiche pour ton école" },
      steps: {
        en: [
          "Open the Workshop in this app and choose Writing.",
          "Type the name of your school and make it a title. Put it in the centre.",
          "Add a heading called Our rules, then a numbered list of three rules.",
          "Add a heading called What to bring, then a bullet list of three things.",
          "Ask the helper to check your text, and fix it yourself.",
          "The same steps work in LibreOffice Writer. Try them there, then export a PDF.",
        ],
        fr: [
          "Ouvre l'Atelier dans cette application et choisis Texte.",
          "Tape le nom de ton école et fais-en un titre. Place-le au centre.",
          "Ajoute un sous-titre Nos règles, puis une liste numérotée de trois règles.",
          "Ajoute un sous-titre À apporter, puis une liste à puces de trois choses.",
          "Demande à l'assistant de relire ton texte, et corrige-le toi-même.",
          "Les mêmes étapes marchent dans LibreOffice Writer. Essaie-les là-bas, puis exporte un PDF.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "What is the best way to make a heading?", fr: "Quelle est la meilleure façon de faire un sous-titre ?" },
        options: {
          en: ["Press the space bar many times", "Choose a heading style", "Type it in capital letters only"],
          fr: ["Appuyer plusieurs fois sur la barre d'espace", "Choisir un style de titre", "Le taper seulement en majuscules"],
        },
        answer: 1,
        why: { en: "Styles make all headings look the same, and you can change them all at once.", fr: "Avec les styles, tous les titres se ressemblent, et tu peux les changer d'un seul coup." },
      },
      {
        q: { en: "Which list is best for the steps of a recipe?", fr: "Quelle liste convient le mieux aux étapes d'une recette ?" },
        options: { en: ["A numbered list", "A bullet list", "No list at all"], fr: ["Une liste numérotée", "Une liste à puces", "Aucune liste"] },
        answer: 0,
        why: { en: "Numbers show the order of the steps.", fr: "Les numéros montrent l'ordre des étapes." },
      },
      {
        q: { en: "You want anyone to read your document, on any computer or phone. You…", fr: "Tu veux que tout le monde puisse lire ton document, sur n'importe quel ordinateur ou téléphone. Tu…" },
        options: { en: ["Delete it", "Make all the text bold", "Export it as a PDF"], fr: ["Le supprimes", "Mets tout le texte en gras", "L'exportes en PDF"] },
        answer: 2,
        why: { en: "A PDF looks the same everywhere.", fr: "Un PDF a le même aspect partout." },
      },
    ],
  },

  {
    id: "calc-excel",
    track: "office",
    studio: "sheet",
    icon: "table",
    minutes: 25,
    title: { en: "Spreadsheets: Calc and Excel", fr: "Les tableurs : Calc et Excel" },
    goal: {
      en: "Find a cell by its name, type text and numbers, and write formulas that count for you.",
      fr: "Trouver une cellule par son nom, taper du texte et des nombres, et écrire des formules qui comptent pour toi.",
    },
    sections: [
      {
        title: { en: "Cells, rows and columns", fr: "Cellules, lignes et colonnes" },
        body: {
          en: "A spreadsheet is a big table. LibreOffice Calc and Microsoft Excel are spreadsheets, and they work the same way.\n- Columns go down. They have letters: A, B, C.\n- Rows go across. They have numbers: 1, 2, 3.\n- Each box is a cell. Its name is its column, then its row. The cell in column B and row 2 is called B2.\nClick a cell and type. Press [[Enter]] to go down to the next cell, or [[Tab]] to go right.",
          fr: "Un tableur est un grand tableau. LibreOffice Calc et Microsoft Excel sont des tableurs, et ils fonctionnent de la même façon.\n- Les colonnes vont de haut en bas. Elles ont des lettres : A, B, C.\n- Les lignes vont de gauche à droite. Elles ont des numéros : 1, 2, 3.\n- Chaque case est une cellule. Son nom, c'est sa colonne, puis sa ligne. La cellule de la colonne B et de la ligne 2 s'appelle B2.\nClique sur une cellule et tape. Appuie sur [[Entrée]] pour descendre à la cellule suivante, ou sur [[Tab]] pour aller à droite.",
        },
      },
      {
        title: { en: "Text and numbers", fr: "Du texte et des nombres" },
        body: {
          en: "A cell can hold text or a number. Imagine a list from the market. In column A, type the names: rice, beans, oil. In column B, type the prices: 150, 90, 250.\nThe spreadsheet puts text on the left of the cell and numbers on the right. That is how you know it understood.\nType only the number in a price cell. If you type 150 gourdes, the spreadsheet sees text, and it cannot count with it. Put the word gourdes in the title of the column.",
          fr: "Une cellule peut contenir du texte ou un nombre. Imagine une liste du marché. Dans la colonne A, tape les noms : riz, pois, huile. Dans la colonne B, tape les prix : 150, 90, 250.\nLe tableur place le texte à gauche de la cellule et les nombres à droite. C'est comme ça que tu sais qu'il a compris.\nTape seulement le nombre dans une cellule de prix. Si tu tapes 150 gourdes, le tableur voit du texte, et il ne peut pas compter avec. Mets le mot gourdes dans le titre de la colonne.",
        },
      },
      {
        title: { en: "Formulas", fr: "Les formules" },
        body: {
          en: "A formula tells the spreadsheet to calculate. Every formula starts with the sign =.\n- =B2+B3 adds the two cells.\n- =B2-B3 takes one away from the other.\n- =B2*C2 multiplies: a price times how many you buy.\n- =B2/4 divides by 4.\nType the formula, then press [[Enter]]. The cell shows the result.\nNow change the number in B2. The result changes by itself. This is the great power of a spreadsheet: you write the formula once, and it always stays right.",
          fr: "Une formule demande au tableur de calculer. Toutes les formules commencent par le signe =.\n- =B2+B3 additionne les deux cellules.\n- =B2-B3 enlève l'une de l'autre.\n- =B2*C2 multiplie : un prix fois la quantité achetée.\n- =B2/4 divise par 4.\nTape la formule, puis appuie sur [[Entrée]]. La cellule affiche le résultat.\nMaintenant, change le nombre dans B2. Le résultat change tout seul. C'est la grande force d'un tableur : tu écris la formule une fois, et elle reste toujours juste.",
        },
      },
      {
        title: { en: "Functions, sorting and charts", fr: "Fonctions, tri et graphiques" },
        body: {
          en: "A function is a ready-made formula. It works on a group of cells called a range. B2:B6 means all the cells from B2 down to B6.\n- =SUM(B2:B6) adds them all.\n- =AVERAGE(B2:B6) gives the average, like the average of your class marks.\n- =MIN(B2:B6) finds the smallest, and =MAX(B2:B6) the biggest.\nIn LibreOffice in French, the names are in French: SOMME and MOYENNE. MIN and MAX stay the same.\nTo put a list in order, select it, open the Data menu and choose Sort. To see your numbers as a picture, select them, open the Insert menu and choose Chart.",
          fr: "Une fonction est une formule toute prête. Elle travaille sur un groupe de cellules appelé une plage. B2:B6 veut dire toutes les cellules de B2 jusqu'à B6.\n- =SOMME(B2:B6) les additionne toutes.\n- =MOYENNE(B2:B6) donne la moyenne, comme la moyenne de tes notes.\n- =MIN(B2:B6) trouve la plus petite, et =MAX(B2:B6) la plus grande.\nDans LibreOffice en anglais, les noms sont en anglais : SUM et AVERAGE. MIN et MAX ne changent pas.\nPour mettre une liste en ordre, sélectionne-la, ouvre le menu Données et choisis Trier. Pour voir tes nombres en image, sélectionne-les, ouvre le menu Insertion et choisis Diagramme.",
        },
      },
    ],
    words: [
      { term: { en: "Cell", fr: "Cellule" }, def: { en: "One box in a spreadsheet, with a name like B2.", fr: "Une case du tableur, avec un nom comme B2." } },
      { term: { en: "Formula", fr: "Formule" }, def: { en: "A calculation in a cell. It starts with =.", fr: "Un calcul dans une cellule. Elle commence par =." } },
      { term: { en: "Range", fr: "Plage" }, def: { en: "A group of cells, written like B2:B6.", fr: "Un groupe de cellules, écrit comme B2:B6." } },
      { term: { en: "Function", fr: "Fonction" }, def: { en: "A ready-made formula, like SUM or AVERAGE.", fr: "Une formule toute prête, comme SOMME ou MOYENNE." } },
    ],
    activity: {
      title: { en: "A trip to the market", fr: "Un tour au marché" },
      steps: {
        en: [
          "Open the Workshop in this app and choose Spreadsheet.",
          "In A1 type Item, and in B1 type Price. Then list five things from the market with their prices, in rows 2 to 6.",
          "In A7 type Total. In B7 type =SUM(B2:B6) and press Enter.",
          "Change one price. Watch the total change by itself.",
          "In B8, find the most expensive item with =MAX(B2:B6).",
          "The same steps work in LibreOffice Calc. Try them there, then make a chart.",
        ],
        fr: [
          "Ouvre l'Atelier dans cette application et choisis Tableur.",
          "Dans A1, tape Article, et dans B1, tape Prix. Puis fais la liste de cinq choses du marché avec leurs prix, dans les lignes 2 à 6.",
          "Dans A7, tape Total. Dans B7, tape =SOMME(B2:B6) et appuie sur Entrée.",
          "Change un prix. Regarde le total changer tout seul.",
          "Dans B8, trouve l'article le plus cher avec =MAX(B2:B6).",
          "Les mêmes étapes marchent dans LibreOffice Calc. Essaie-les là-bas, puis crée un diagramme.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "What is the name of the cell in column C and row 4?", fr: "Comment s'appelle la cellule de la colonne C et de la ligne 4 ?" },
        options: { en: ["4C", "C4", "CD"], fr: ["4C", "C4", "CD"] },
        answer: 1,
        why: { en: "The column letter comes first, then the row number.", fr: "La lettre de la colonne vient d'abord, puis le numéro de la ligne." },
      },
      {
        q: { en: "Every formula starts with…", fr: "Toutes les formules commencent par…" },
        options: { en: ["The sign =", "The letter F", "A space"], fr: ["Le signe =", "La lettre F", "Un espace"] },
        answer: 0,
        why: { en: "The = sign tells the spreadsheet to calculate.", fr: "Le signe = dit au tableur de calculer." },
      },
      {
        q: { en: "Which formula adds all the cells from B2 to B6?", fr: "Quelle formule additionne toutes les cellules de B2 à B6 ?" },
        options: { en: ["=MAX(B2:B6)", "=B2*B6", "=SUM(B2:B6)"], fr: ["=MAX(B2:B6)", "=B2*B6", "=SOMME(B2:B6)"] },
        answer: 2,
        why: { en: "SUM adds every cell in the range.", fr: "SOMME additionne toutes les cellules de la plage." },
      },
    ],
  },

  {
    id: "impress-powerpoint",
    track: "office",
    studio: "slides",
    icon: "slides",
    minutes: 20,
    title: { en: "Presentations: Impress and PowerPoint", fr: "Les présentations : Impress et PowerPoint" },
    goal: {
      en: "Build a short slide show with one idea per slide, and present it to a group.",
      fr: "Construire un petit diaporama avec une idée par diapositive, et le présenter à un groupe.",
    },
    sections: [
      {
        title: { en: "Slides", fr: "Les diapositives" },
        body: {
          en: "A presentation helps you explain something to a group. It is made of slides. A slide is one full screen that everyone looks at while you speak.\nLibreOffice Impress and Microsoft PowerPoint both make slides, in the same way. The list of your slides is on the left. The big slide in the middle is the one you are working on.\nThe first slide is the title slide. It shows the subject and your name. To add the next one, open the Slide menu and choose New Slide. In PowerPoint, click New Slide.",
          fr: "Une présentation t'aide à expliquer quelque chose à un groupe. Elle est faite de diapositives. Une diapositive est un écran entier que tout le monde regarde pendant que tu parles.\nLibreOffice Impress et Microsoft PowerPoint créent tous les deux des diapositives, de la même façon. La liste de tes diapositives est à gauche. La grande diapositive au milieu est celle sur laquelle tu travailles.\nLa première est la diapositive de titre. Elle montre le sujet et ton nom. Pour ajouter la suivante, ouvre le menu Diapo et choisis Nouvelle diapo. Dans PowerPoint, clique sur Nouvelle diapositive.",
        },
      },
      {
        title: { en: "One idea per slide", fr: "Une idée par diapositive" },
        body: {
          en: "People cannot read and listen at the same time. So a slide should hold very little.\n- One idea on each slide.\n- A short title that says the idea.\n- Three or four short lines, not full sentences.\n- Big text, so the back of the room can read it.\nThe slide is not your speech. It only reminds you and the group of the main points. You say the rest out loud.",
          fr: "On ne peut pas lire et écouter en même temps. Une diapositive doit donc contenir très peu de choses.\n- Une seule idée par diapositive.\n- Un titre court qui dit l'idée.\n- Trois ou quatre lignes courtes, pas des phrases entières.\n- Un texte bien gros, pour qu'on puisse le lire du fond de la salle.\nLa diapositive n'est pas ton discours. Elle rappelle seulement les points importants, à toi et au groupe. Le reste, tu le dis à voix haute.",
        },
      },
      {
        title: { en: "Pictures and colours", fr: "Images et couleurs" },
        body: {
          en: "A picture often says more than words. To add one, open the Insert menu and choose Image. A photo of your school garden shows more than a line about it.\nKeep the look simple.\n- Use the same colours and the same letters on every slide.\n- Use dark text on a light background, or light text on a dark one.\n- Do not use too many moving effects. They pull eyes away from you.",
          fr: "Une image en dit souvent plus que des mots. Pour en ajouter une, ouvre le menu Insertion et choisis Image. Une photo du jardin de ton école montre plus de choses qu'une ligne de texte.\nGarde un aspect simple.\n- Utilise les mêmes couleurs et les mêmes lettres sur toutes les diapositives.\n- Mets un texte foncé sur un fond clair, ou un texte clair sur un fond foncé.\n- N'utilise pas trop d'effets qui bougent. Ils détournent les yeux de toi.",
        },
      },
      {
        title: { en: "Present it", fr: "Présenter" },
        body: {
          en: "Press [[F5]] to start the show, in Impress and in PowerPoint. The slide fills the screen. Press [[→]] or the space bar for the next slide, and [[Esc]] to stop.\n- Stand where everyone can see you.\n- Look at the people, not at the screen.\n- Speak slowly and loudly.\n- Do not read your slides word for word.\nPractise out loud before the real day, alone or with a friend. Everyone feels shy at first. Practice makes it easier.",
          fr: "Appuie sur [[F5]] pour lancer le diaporama, dans Impress comme dans PowerPoint. La diapositive remplit l'écran. Appuie sur [[→]] ou sur la barre d'espace pour la diapositive suivante, et sur [[Échap]] pour arrêter.\n- Place-toi là où tout le monde te voit.\n- Regarde les personnes, pas l'écran.\n- Parle lentement et fort.\n- Ne lis pas tes diapositives mot à mot.\nEntraîne-toi à voix haute avant le grand jour, seul ou avec un ami. Tout le monde est timide au début. L'entraînement rend les choses plus faciles.",
        },
      },
    ],
    words: [
      { term: { en: "Slide", fr: "Diapositive" }, def: { en: "One screen of a presentation.", fr: "Un écran d'une présentation." } },
      { term: { en: "Slide show", fr: "Diaporama" }, def: { en: "The slides shown one after another on the full screen.", fr: "Les diapositives montrées l'une après l'autre en plein écran." } },
      { term: { en: "Title slide", fr: "Diapositive de titre" }, def: { en: "The first slide, with the subject and your name.", fr: "La première diapositive, avec le sujet et ton nom." } },
      { term: { en: "Audience", fr: "Public" }, def: { en: "The people who watch and listen to you.", fr: "Les personnes qui te regardent et t'écoutent." } },
    ],
    activity: {
      title: { en: "My school in four slides", fr: "Mon école en quatre diapositives" },
      steps: {
        en: [
          "Open the Workshop in this app and choose Slides.",
          "Make a title slide: My school, and your first name.",
          "Add three slides, with one idea on each: where it is, what we learn, what I like best.",
          "Keep each slide to four short lines or fewer. Ask the helper if a slide has too many words.",
          "Start the show and present it out loud to a friend.",
          "The same steps work in LibreOffice Impress. Try them there, and add a picture.",
        ],
        fr: [
          "Ouvre l'Atelier dans cette application et choisis Diaporama.",
          "Fais une diapositive de titre : Mon école, et ton prénom.",
          "Ajoute trois diapositives, avec une idée sur chacune : où elle se trouve, ce qu'on y apprend, ce que je préfère.",
          "Garde quatre lignes courtes ou moins par diapositive. Demande à l'assistant si une diapositive a trop de mots.",
          "Lance le diaporama et présente-le à voix haute à un ami.",
          "Les mêmes étapes marchent dans LibreOffice Impress. Essaie-les là-bas, et ajoute une image.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "How much should you put on one slide?", fr: "Que faut-il mettre sur une diapositive ?" },
        options: {
          en: ["Everything you will say", "One idea, in a few short lines", "As many pictures as you can"],
          fr: ["Tout ce que tu vas dire", "Une idée, en quelques lignes courtes", "Le plus d'images possible"],
        },
        answer: 1,
        why: { en: "People cannot read a lot and listen to you at the same time.", fr: "On ne peut pas lire beaucoup et t'écouter en même temps." },
      },
      {
        q: { en: "Which key starts the slide show?", fr: "Quelle touche lance le diaporama ?" },
        options: { en: ["Esc", "Backspace", "F5"], fr: ["Échap", "Retour arrière", "F5"] },
        answer: 2,
        why: { en: "F5 starts the show in Impress and in PowerPoint.", fr: "F5 lance le diaporama dans Impress et dans PowerPoint." },
      },
      {
        q: { en: "While you present, you should look at…", fr: "Pendant que tu présentes, tu dois regarder…" },
        options: { en: ["The people listening", "The screen behind you", "Your shoes"], fr: ["Les personnes qui écoutent", "L'écran derrière toi", "Tes chaussures"] },
        answer: 0,
        why: { en: "You speak to people. The slides are only there to help.", fr: "Tu parles à des personnes. Les diapositives sont seulement là pour aider." },
      },
    ],
  },
];
