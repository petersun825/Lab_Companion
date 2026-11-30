// Lesson content, in English and French. Works with no internet.
//
// Lessons are shown in three groups (TRACKS below). The computer basics are in
// this file. Office lessons are in lessons-office.js and computer science
// lessons in lessons-cs.js.
//
// Body text format: one paragraph per line. Lines starting with "- " become a
// list. [[Key]] is shown as a keyboard key.
//
// To add a lesson, copy one object below and keep the same fields. Each quiz
// question has three options; `answer` is the index of the right one (0, 1 or 2).

import { OFFICE_LESSONS } from "./lessons-office.js";
import { CS_LESSONS } from "./lessons-cs.js";

const BASIC_LESSONS = [
  {
    id: "meet-computer",
    icon: "monitor",
    minutes: 15,
    title: { en: "Meet the computer", fr: "Découvrir l'ordinateur" },
    goal: {
      en: "Name the main parts of a computer and say what each one does.",
      fr: "Nommer les parties principales d'un ordinateur et dire à quoi sert chacune.",
    },
    sections: [
      {
        title: { en: "A machine that follows instructions", fr: "Une machine qui suit des instructions" },
        body: {
          en: "A computer is a machine that follows instructions very quickly. It can help you write, draw, count, learn and talk with people far away.\nThe computer does not think by itself. People write the instructions, called programs, that tell it what to do.",
          fr: "Un ordinateur est une machine qui suit des instructions très vite. Il peut t'aider à écrire, dessiner, compter, apprendre et parler avec des personnes loin de toi.\nL'ordinateur ne pense pas tout seul. Ce sont des personnes qui écrivent les instructions, appelées programmes, qui lui disent quoi faire.",
        },
      },
      {
        title: { en: "The parts you can touch", fr: "Les parties que tu peux toucher" },
        body: {
          en: "The parts you can touch are called hardware.\n- The screen shows pictures and words.\n- The keyboard lets you type letters and numbers.\n- The mouse or touchpad moves the pointer on the screen.\n- The case holds the brain of the computer. On a laptop, everything is in one piece.\n- Speakers or headphones play sound.",
          fr: "Les parties que tu peux toucher s'appellent le matériel.\n- L'écran affiche des images et des mots.\n- Le clavier permet de taper des lettres et des chiffres.\n- La souris ou le pavé tactile déplace le pointeur sur l'écran.\n- Le boîtier contient le cerveau de l'ordinateur. Sur un portable, tout est dans un seul morceau.\n- Les haut-parleurs ou le casque jouent le son.",
        },
      },
      {
        title: { en: "Input, processing, output", fr: "Entrée, traitement, sortie" },
        body: {
          en: "Every computer does three jobs.\n- Input: you give it information, by typing or clicking.\n- Processing: the computer works on that information.\n- Output: it shows you the result on the screen, or plays it as sound.\nWhen you type the letter A, the keyboard is the input, the computer processes it, and the A on the screen is the output.",
          fr: "Chaque ordinateur fait trois choses.\n- L'entrée : tu lui donnes une information, en tapant ou en cliquant.\n- Le traitement : l'ordinateur travaille sur cette information.\n- La sortie : il te montre le résultat à l'écran, ou te le fait entendre.\nQuand tu tapes la lettre A, le clavier est l'entrée, l'ordinateur la traite, et le A à l'écran est la sortie.",
        },
      },
      {
        title: { en: "Software", fr: "Les logiciels" },
        body: {
          en: "The programs inside the computer are called software. You cannot touch software, but you use it all the time.\nThe operating system, such as Windows, starts the computer and runs everything. Apps, like a word processor or a web browser, each help you do one kind of job.",
          fr: "Les programmes à l'intérieur de l'ordinateur s'appellent les logiciels. Tu ne peux pas toucher un logiciel, mais tu l'utilises tout le temps.\nLe système d'exploitation, comme Windows, démarre l'ordinateur et fait tout fonctionner. Les applications, comme un traitement de texte ou un navigateur web, t'aident chacune à faire un type de travail.",
        },
      },
    ],
    words: [
      { term: { en: "Hardware", fr: "Matériel" }, def: { en: "The parts of a computer you can touch.", fr: "Les parties de l'ordinateur que tu peux toucher." } },
      { term: { en: "Software", fr: "Logiciel" }, def: { en: "The programs that run inside the computer.", fr: "Les programmes qui fonctionnent dans l'ordinateur." } },
      { term: { en: "Input", fr: "Entrée" }, def: { en: "Information you give to the computer.", fr: "Une information que tu donnes à l'ordinateur." } },
      { term: { en: "Output", fr: "Sortie" }, def: { en: "The result the computer shows or plays.", fr: "Le résultat que l'ordinateur montre ou fait entendre." } },
    ],
    activity: {
      title: { en: "Find the parts", fr: "Trouve les parties" },
      steps: {
        en: ["Point to the screen, the keyboard and the mouse or touchpad.", "Find the power button.", "Tell a friend one input part and one output part."],
        fr: ["Montre l'écran, le clavier et la souris ou le pavé tactile.", "Trouve le bouton d'alimentation.", "Dis à un ami une partie d'entrée et une partie de sortie."],
      },
    },
    quiz: [
      {
        q: { en: "Which part shows pictures and words?", fr: "Quelle partie affiche des images et des mots ?" },
        options: { en: ["The keyboard", "The screen", "The mouse"], fr: ["Le clavier", "L'écran", "La souris"] },
        answer: 1,
        why: { en: "The screen is an output part: it shows you the result.", fr: "L'écran est une partie de sortie : il te montre le résultat." },
      },
      {
        q: { en: "Typing on the keyboard is an example of…", fr: "Taper sur le clavier, c'est un exemple de…" },
        options: { en: ["Input", "Output", "Software"], fr: ["Entrée", "Sortie", "Logiciel"] },
        answer: 0,
        why: { en: "When you type, you give information to the computer. That is input.", fr: "Quand tu tapes, tu donnes une information à l'ordinateur. C'est une entrée." },
      },
      {
        q: { en: "What is software?", fr: "Qu'est-ce qu'un logiciel ?" },
        options: {
          en: ["The parts you can touch", "The programs inside the computer", "The power cable"],
          fr: ["Les parties que tu peux toucher", "Les programmes dans l'ordinateur", "Le câble d'alimentation"],
        },
        answer: 1,
        why: { en: "Software is the programs. Hardware is what you can touch.", fr: "Les logiciels sont les programmes. Le matériel, c'est ce que tu peux toucher." },
      },
    ],
  },

  {
    id: "power-care",
    icon: "sun",
    minutes: 10,
    title: { en: "Start, stop and care for the lab", fr: "Allumer, éteindre et prendre soin de la salle" },
    goal: {
      en: "Turn a computer on and off the right way, and help the lab save electricity.",
      fr: "Allumer et éteindre un ordinateur correctement, et aider la salle à économiser l'électricité.",
    },
    sections: [
      {
        title: { en: "Turning on", fr: "Allumer" },
        body: {
          en: "Press the power button once and let go. Then wait: the computer needs a minute to start. You will see a light, then a logo, then the desktop.\nDo not press the button many times. If a password screen appears, ask your teacher.",
          fr: "Appuie une fois sur le bouton d'alimentation, puis relâche. Ensuite, attends : l'ordinateur a besoin d'une minute pour démarrer. Tu verras une lumière, puis un logo, puis le bureau.\nN'appuie pas plusieurs fois sur le bouton. Si un écran de mot de passe apparaît, demande à ton enseignant.",
        },
      },
      {
        title: { en: "Shutting down the right way", fr: "Bien éteindre" },
        body: {
          en: "Never pull the cable or hold the power button to turn the computer off. That can break your work and the computer. Instead:\n- Save your work.\n- Close your apps.\n- Open the Start menu, choose Power, then Shut down.\n- Wait until the screen is black before you close a laptop.",
          fr: "Ne débranche jamais le câble et ne garde pas le doigt sur le bouton pour éteindre. Cela peut abîmer ton travail et l'ordinateur. À la place :\n- Enregistre ton travail.\n- Ferme tes applications.\n- Ouvre le menu Démarrer, choisis Marche/Arrêt, puis Arrêter.\n- Attends que l'écran soit noir avant de fermer un portable.",
        },
      },
      {
        title: { en: "A lab that runs on the sun", fr: "Une salle qui marche au soleil" },
        body: {
          en: "In a solar lab, solar panels turn sunlight into electricity, and a battery stores it so the computers can work. Electricity is precious, so we save it:\n- Turn the screen brightness down a little.\n- Shut down computers when class is finished.\n- Unplug chargers that are not in use.\n- Tell your teacher if a light, cable or panel looks broken.",
          fr: "Dans une salle solaire, les panneaux solaires transforment la lumière du soleil en électricité, et une batterie la garde pour que les ordinateurs fonctionnent. L'électricité est précieuse, alors on l'économise :\n- Baisse un peu la luminosité de l'écran.\n- Éteins les ordinateurs à la fin du cours.\n- Débranche les chargeurs qui ne servent pas.\n- Préviens ton enseignant si une lumière, un câble ou un panneau semble cassé.",
        },
      },
      {
        title: { en: "Keep the computer healthy", fr: "Garder l'ordinateur en bonne santé" },
        body: {
          en: "Computers do not like water, food, dust or heat.\n- Wash and dry your hands before class.\n- Keep drinks away from the table.\n- Carry a laptop closed, with two hands.\n- Never touch the wires inside or behind the computer.\nIf something smells hot or makes a strange noise, stop and call your teacher.",
          fr: "Les ordinateurs n'aiment pas l'eau, la nourriture, la poussière ni la chaleur.\n- Lave-toi et sèche-toi les mains avant le cours.\n- Garde les boissons loin de la table.\n- Porte un portable fermé, avec les deux mains.\n- Ne touche jamais les fils à l'intérieur ou derrière l'ordinateur.\nSi quelque chose sent le chaud ou fait un bruit bizarre, arrête-toi et appelle ton enseignant.",
        },
      },
    ],
    words: [
      { term: { en: "Power button", fr: "Bouton d'alimentation" }, def: { en: "The button that turns the computer on.", fr: "Le bouton qui allume l'ordinateur." } },
      { term: { en: "Desktop", fr: "Bureau" }, def: { en: "The first screen you see after the computer starts.", fr: "Le premier écran que tu vois après le démarrage." } },
      { term: { en: "Solar panel", fr: "Panneau solaire" }, def: { en: "A flat panel that turns sunlight into electricity.", fr: "Un panneau plat qui transforme la lumière du soleil en électricité." } },
      { term: { en: "Battery", fr: "Batterie" }, def: { en: "A box that stores electricity for later.", fr: "Une boîte qui garde l'électricité pour plus tard." } },
    ],
    activity: {
      title: { en: "Start and stop", fr: "Démarrer et arrêter" },
      steps: {
        en: ["Turn the computer on and count how many seconds it takes.", "Lower the screen brightness one step.", "At the end of class, shut down the right way and watch the screen go black."],
        fr: ["Allume l'ordinateur et compte combien de secondes il lui faut.", "Baisse la luminosité de l'écran d'un cran.", "À la fin du cours, éteins correctement et regarde l'écran devenir noir."],
      },
    },
    quiz: [
      {
        q: { en: "What is the right way to turn off a computer?", fr: "Quelle est la bonne façon d'éteindre un ordinateur ?" },
        options: {
          en: ["Pull out the cable", "Start, then Power, then Shut down", "Close the lid right away"],
          fr: ["Débrancher le câble", "Démarrer, puis Marche/Arrêt, puis Arrêter", "Fermer l'écran tout de suite"],
        },
        answer: 1,
        why: { en: "Shutting down from the Start menu closes everything safely.", fr: "Arrêter depuis le menu Démarrer ferme tout sans danger." },
      },
      {
        q: { en: "In a solar lab, where does the electricity come from?", fr: "Dans une salle solaire, d'où vient l'électricité ?" },
        options: { en: ["The sun, through solar panels", "The wind", "The river"], fr: ["Du soleil, grâce aux panneaux solaires", "Du vent", "De la rivière"] },
        answer: 0,
        why: { en: "Solar panels turn sunlight into electricity, and a battery stores it.", fr: "Les panneaux solaires transforment la lumière en électricité, et une batterie la garde." },
      },
      {
        q: { en: "You spill water near the computer. What do you do first?", fr: "Tu renverses de l'eau près de l'ordinateur. Que fais-tu d'abord ?" },
        options: {
          en: ["Keep typing", "Move back and call the teacher", "Wipe the keyboard while it is on"],
          fr: ["Continuer à taper", "Reculer et appeler l'enseignant", "Essuyer le clavier allumé"],
        },
        answer: 1,
        why: { en: "Water and electricity are dangerous together. An adult should handle it.", fr: "L'eau et l'électricité sont dangereuses ensemble. Un adulte doit s'en occuper." },
      },
    ],
  },

  {
    id: "mouse",
    icon: "mouse",
    minutes: 15,
    practice: "mouse",
    title: { en: "The mouse and touchpad", fr: "La souris et le pavé tactile" },
    goal: {
      en: "Point, click, double-click, right-click, drag and scroll.",
      fr: "Pointer, cliquer, double-cliquer, faire un clic droit, glisser et faire défiler.",
    },
    sections: [
      {
        title: { en: "The pointer", fr: "Le pointeur" },
        body: {
          en: "The small arrow on the screen is the pointer. When you move the mouse on the table, the pointer moves the same way.\nHold the mouse gently, with your hand resting on it: first finger on the left button, middle finger on the right button. On a laptop, slide one finger on the touchpad.",
          fr: "La petite flèche à l'écran s'appelle le pointeur. Quand tu déplaces la souris sur la table, le pointeur bouge de la même façon.\nTiens la souris doucement, la main posée dessus : l'index sur le bouton gauche, le majeur sur le bouton droit. Sur un portable, fais glisser un doigt sur le pavé tactile.",
        },
      },
      {
        title: { en: "Click, double-click, right-click", fr: "Clic, double-clic, clic droit" },
        body: {
          en: "- Click: press and release the left button once. It selects something or presses a button.\n- Double-click: click twice quickly without moving. It opens a file or an app.\n- Right-click: press the right button once. It shows a small menu of choices.",
          fr: "- Clic : appuie et relâche une fois le bouton gauche. Cela sélectionne quelque chose ou appuie sur un bouton.\n- Double-clic : clique deux fois rapidement sans bouger. Cela ouvre un fichier ou une application.\n- Clic droit : appuie une fois sur le bouton droit. Cela affiche un petit menu de choix.",
        },
      },
      {
        title: { en: "Drag and scroll", fr: "Glisser et faire défiler" },
        body: {
          en: "To drag, point at something, hold the left button down, move the mouse, then let go. This is how you move a file into a folder.\nTo scroll, roll the small wheel between the buttons, or slide two fingers up or down on the touchpad. Scrolling moves a long page up and down.",
          fr: "Pour glisser, pointe un objet, garde le bouton gauche enfoncé, déplace la souris, puis relâche. C'est ainsi qu'on déplace un fichier dans un dossier.\nPour faire défiler, tourne la petite molette entre les boutons, ou fais glisser deux doigts vers le haut ou le bas sur le pavé tactile. Faire défiler déplace une longue page vers le haut et vers le bas.",
        },
      },
    ],
    words: [
      { term: { en: "Pointer", fr: "Pointeur" }, def: { en: "The small arrow that follows the mouse.", fr: "La petite flèche qui suit la souris." } },
      { term: { en: "Double-click", fr: "Double-clic" }, def: { en: "Two quick clicks that open something.", fr: "Deux clics rapides qui ouvrent quelque chose." } },
      { term: { en: "Drag", fr: "Glisser" }, def: { en: "Hold the button down while you move.", fr: "Garder le bouton enfoncé pendant qu'on bouge." } },
      { term: { en: "Scroll", fr: "Faire défiler" }, def: { en: "Move a page up or down.", fr: "Déplacer une page vers le haut ou le bas." } },
    ],
    activity: {
      title: { en: "Mouse practice", fr: "Entraînement à la souris" },
      steps: {
        en: ["Open Mouse practice.", "Finish all five challenges: click, double-click, right-click, drag and scroll.", "Try again and beat your time."],
        fr: ["Ouvre l'entraînement à la souris.", "Réussis les cinq défis : clic, double-clic, clic droit, glisser et défiler.", "Recommence et bats ton temps."],
      },
    },
    quiz: [
      {
        q: { en: "To open a file, you usually…", fr: "Pour ouvrir un fichier, en général tu…" },
        options: { en: ["Right-click it", "Double-click it", "Scroll"], fr: ["Fais un clic droit", "Double-cliques dessus", "Fais défiler"] },
        answer: 1,
        why: { en: "A double-click opens files and apps.", fr: "Un double-clic ouvre les fichiers et les applications." },
      },
      {
        q: { en: "A right-click shows…", fr: "Un clic droit affiche…" },
        options: { en: ["A small menu of choices", "The desktop", "Nothing at all"], fr: ["Un petit menu de choix", "Le bureau", "Rien du tout"] },
        answer: 0,
        why: { en: "The right button opens a menu with things you can do.", fr: "Le bouton droit ouvre un menu avec des actions possibles." },
      },
      {
        q: { en: "To drag something, you…", fr: "Pour glisser un objet, tu…" },
        options: {
          en: ["Hold the left button while you move", "Click twice", "Turn the wheel"],
          fr: ["Gardes le bouton gauche enfoncé en bougeant", "Cliques deux fois", "Tournes la molette"],
        },
        answer: 0,
        why: { en: "Dragging means holding the button down until you let go.", fr: "Glisser, c'est garder le bouton enfoncé jusqu'à ce qu'on relâche." },
      },
    ],
  },

  {
    id: "keyboard",
    icon: "keyboard",
    minutes: 20,
    practice: "typing",
    title: { en: "The keyboard", fr: "Le clavier" },
    goal: {
      en: "Use the main keys, type accents, and sit well while you type.",
      fr: "Utiliser les touches principales, taper les accents et bien s'asseoir pour taper.",
    },
    sections: [
      {
        title: { en: "Letters, numbers and the space bar", fr: "Lettres, chiffres et barre d'espace" },
        body: {
          en: "The keyboard has keys for letters, numbers and symbols. The long key at the bottom is the space bar: it puts a space between words.\nPress a key quickly and let go. If you hold it down, the letter repeats: aaaaaa.",
          fr: "Le clavier a des touches pour les lettres, les chiffres et les symboles. La longue touche en bas est la barre d'espace : elle met un espace entre les mots.\nAppuie vite sur une touche et relâche. Si tu restes appuyé, la lettre se répète : aaaaaa.",
        },
      },
      {
        title: { en: "Keys that help you write", fr: "Les touches qui t'aident à écrire" },
        body: {
          en: "- [[Enter]] starts a new line, or says yes to a button.\n- [[Backspace]] erases the letter before the cursor.\n- [[Delete]] erases the letter after the cursor.\n- [[Shift]] and a letter together make one capital letter.\n- [[Caps Lock]] makes all letters capitals until you press it again.\n- The arrow keys move the cursor without erasing.",
          fr: "- [[Entrée]] commence une nouvelle ligne, ou dit oui à un bouton.\n- [[Retour arrière]] efface la lettre avant le curseur.\n- [[Suppr]] efface la lettre après le curseur.\n- [[Maj]] avec une lettre fait une majuscule.\n- [[Verr. Maj]] met toutes les lettres en majuscules, jusqu'à ce que tu appuies de nouveau.\n- Les flèches déplacent le curseur sans effacer.",
        },
      },
      {
        title: { en: "Accents and special letters", fr: "Les accents" },
        body: {
          en: "French and Haitian Creole use letters like é, è, à and ò.\nOn an AZERTY keyboard, é and è are printed on the number row. On a QWERTY keyboard set to US International, type ' then e to get é, or ` then e to get è.\nAsk your teacher which keyboard your lab uses.",
          fr: "Le français et le créole haïtien utilisent des lettres comme é, è, à et ò.\nSur un clavier AZERTY, é et è sont écrits sur la rangée des chiffres. Sur un clavier QWERTY réglé en « États-Unis international », tape ' puis e pour obtenir é, ou ` puis e pour obtenir è.\nDemande à ton enseignant quel clavier utilise ta salle.",
        },
      },
      {
        title: { en: "Sit and type well", fr: "Bien s'asseoir pour taper" },
        body: {
          en: "Sit up straight with your feet flat on the floor. Keep your wrists relaxed and your eyes on the screen.\nRest your fingers on the middle row. On QWERTY, the left hand sits on A S D F and the right hand on J K L ;. On AZERTY, the left hand sits on Q S D F and the right hand on J K L M.\nThe small bumps on F and J help you find them without looking.",
          fr: "Assieds-toi bien droit, les pieds à plat sur le sol. Garde les poignets détendus et les yeux sur l'écran.\nPose les doigts sur la rangée du milieu. En AZERTY, la main gauche est sur Q S D F et la main droite sur J K L M. En QWERTY, la main gauche est sur A S D F et la main droite sur J K L ;.\nLes petites bosses sur F et J t'aident à les trouver sans regarder.",
        },
      },
    ],
    words: [
      { term: { en: "Space bar", fr: "Barre d'espace" }, def: { en: "The long key that adds a space.", fr: "La longue touche qui ajoute un espace." } },
      { term: { en: "Cursor", fr: "Curseur" }, def: { en: "The blinking line where your next letter goes.", fr: "La ligne qui clignote, là où va ta prochaine lettre." } },
      { term: { en: "Shift", fr: "Maj" }, def: { en: "Hold it to type one capital letter.", fr: "Garde-la enfoncée pour taper une majuscule." } },
      { term: { en: "Home row", fr: "Rangée de repos" }, def: { en: "The middle row where your fingers rest.", fr: "La rangée du milieu où tes doigts se posent." } },
    ],
    activity: {
      title: { en: "Typing practice", fr: "Entraînement à la frappe" },
      steps: {
        en: ["Open Typing practice and choose your keyboard: QWERTY or AZERTY.", "Start with the home row, then try words and sentences.", "Look at the screen, not at your hands."],
        fr: ["Ouvre l'entraînement à la frappe et choisis ton clavier : AZERTY ou QWERTY.", "Commence par la rangée de repos, puis essaie des mots et des phrases.", "Regarde l'écran, pas tes mains."],
      },
    },
    quiz: [
      {
        q: { en: "Which key erases the letter before the cursor?", fr: "Quelle touche efface la lettre avant le curseur ?" },
        options: { en: ["Backspace", "Enter", "Shift"], fr: ["Retour arrière", "Entrée", "Maj"] },
        answer: 0,
        why: { en: "Backspace moves back and erases one letter.", fr: "Retour arrière recule et efface une lettre." },
      },
      {
        q: { en: "How do you type one capital letter?", fr: "Comment taper une seule majuscule ?" },
        options: {
          en: ["Hold Shift and press the letter", "Press Caps Lock twice", "Press the space bar"],
          fr: ["Garder Maj et appuyer sur la lettre", "Appuyer deux fois sur Verr. Maj", "Appuyer sur la barre d'espace"],
        },
        answer: 0,
        why: { en: "Shift makes a capital only while you hold it.", fr: "Maj fait une majuscule seulement pendant que tu la tiens." },
      },
      {
        q: { en: "Where do your fingers rest when you type?", fr: "Où se posent tes doigts quand tu tapes ?" },
        options: { en: ["On the middle row", "On the number row", "On the space bar"], fr: ["Sur la rangée du milieu", "Sur la rangée des chiffres", "Sur la barre d'espace"] },
        answer: 0,
        why: { en: "The middle row is the home row. The bumps on F and J show the way.", fr: "La rangée du milieu est la rangée de repos. Les bosses sur F et J te guident." },
      },
    ],
  },

  {
    id: "files",
    icon: "folder",
    minutes: 15,
    title: { en: "Files and folders", fr: "Fichiers et dossiers" },
    goal: {
      en: "Save your work, give it a clear name and keep it tidy in folders.",
      fr: "Enregistrer ton travail, lui donner un nom clair et le ranger dans des dossiers.",
    },
    sections: [
      {
        title: { en: "What is a file?", fr: "Qu'est-ce qu'un fichier ?" },
        body: {
          en: "Everything you make on a computer is kept in a file: a story, a drawing, a photo, a song.\nEach file has a name and an icon. The icon shows what kind of file it is and which app opens it.",
          fr: "Tout ce que tu crées sur un ordinateur est gardé dans un fichier : une histoire, un dessin, une photo, une chanson.\nChaque fichier a un nom et une icône. L'icône montre de quel type de fichier il s'agit et quelle application l'ouvre.",
        },
      },
      {
        title: { en: "Folders keep things tidy", fr: "Les dossiers rangent tout" },
        body: {
          en: "A folder is like a school bag: it holds files, and even other folders. Make one folder with your name, then a folder inside it for each subject.\nTo make a folder, right-click an empty space, choose New, then Folder. Type a name and press [[Enter]].",
          fr: "Un dossier, c'est comme un cartable : il contient des fichiers, et même d'autres dossiers. Crée un dossier à ton nom, puis un dossier dedans pour chaque matière.\nPour créer un dossier, fais un clic droit dans un espace vide, choisis Nouveau, puis Dossier. Tape un nom et appuie sur [[Entrée]].",
        },
      },
      {
        title: { en: "Save, and save often", fr: "Enregistre, et souvent" },
        body: {
          en: "Saving keeps your work when the computer turns off. The first time, choose File, then Save As. Pick your folder and give the file a clear name, like Story-Marie-March.\nAfter that, press [[Ctrl]] + [[S]] often. If the power stops before you save, the new work is lost.",
          fr: "Enregistrer garde ton travail quand l'ordinateur s'éteint. La première fois, choisis Fichier, puis Enregistrer sous. Choisis ton dossier et donne au fichier un nom clair, comme Histoire-Marie-mars.\nEnsuite, appuie souvent sur [[Ctrl]] + [[S]]. Si le courant s'arrête avant que tu enregistres, le nouveau travail est perdu.",
        },
      },
      {
        title: { en: "Finding and moving files", fr: "Retrouver et déplacer des fichiers" },
        body: {
          en: "Open File Explorer, the yellow folder icon, to see your folders. Double-click a folder to open it. Drag a file onto a folder to move it there.\nA USB key lets you carry files to another computer. Plug it in, copy your files, then eject it before you pull it out.",
          fr: "Ouvre l'Explorateur de fichiers, l'icône du dossier jaune, pour voir tes dossiers. Double-clique sur un dossier pour l'ouvrir. Glisse un fichier sur un dossier pour l'y déplacer.\nUne clé USB te permet d'emporter des fichiers sur un autre ordinateur. Branche-la, copie tes fichiers, puis éjecte-la avant de la retirer.",
        },
      },
    ],
    words: [
      { term: { en: "File", fr: "Fichier" }, def: { en: "One piece of saved work, with a name.", fr: "Un travail enregistré, avec un nom." } },
      { term: { en: "Folder", fr: "Dossier" }, def: { en: "A place that holds files and other folders.", fr: "Un endroit qui contient des fichiers et d'autres dossiers." } },
      { term: { en: "Save", fr: "Enregistrer" }, def: { en: "Keep your work so it is still there later.", fr: "Garder ton travail pour le retrouver plus tard." } },
      { term: { en: "USB key", fr: "Clé USB" }, def: { en: "A small stick that carries files.", fr: "Une petite clé qui transporte des fichiers." } },
    ],
    activity: {
      title: { en: "Make your folder", fr: "Crée ton dossier" },
      steps: {
        en: ["On the desktop, make a folder with your first name.", "Inside it, make two folders: Writing and Pictures.", "Rename one of them, then change it back."],
        fr: ["Sur le bureau, crée un dossier avec ton prénom.", "Dedans, crée deux dossiers : Écriture et Images.", "Renomme l'un des deux, puis remets son nom."],
      },
    },
    quiz: [
      {
        q: { en: "What is a folder for?", fr: "À quoi sert un dossier ?" },
        options: { en: ["To hold and sort files", "To play music", "To turn off the computer"], fr: ["Ranger et trier des fichiers", "Jouer de la musique", "Éteindre l'ordinateur"] },
        answer: 0,
        why: { en: "Folders keep your files organised, like a school bag.", fr: "Les dossiers rangent tes fichiers, comme un cartable." },
      },
      {
        q: { en: "Which keys save your work?", fr: "Quelles touches enregistrent ton travail ?" },
        options: { en: ["Ctrl + S", "Ctrl + P", "Alt + F4"], fr: ["Ctrl + S", "Ctrl + P", "Alt + F4"] },
        answer: 0,
        why: { en: "S stands for save. Ctrl + P prints, and Alt + F4 closes the window.", fr: "Ctrl + S enregistre. Ctrl + P imprime, et Alt + F4 ferme la fenêtre." },
      },
      {
        q: { en: "Which file name is the clearest?", fr: "Quel nom de fichier est le plus clair ?" },
        options: { en: ["document1", "Story-Marie-March", "aaaa"], fr: ["document1", "Histoire-Marie-mars", "aaaa"] },
        answer: 1,
        why: { en: "A clear name says what it is, who made it and when.", fr: "Un nom clair dit ce que c'est, qui l'a fait et quand." },
      },
    ],
  },

  {
    id: "document",
    icon: "page",
    minutes: 20,
    title: { en: "Writing a document", fr: "Écrire un document" },
    goal: {
      en: "Type, select and change text, then copy, paste, undo and save.",
      fr: "Taper, sélectionner et modifier du texte, puis copier, coller, annuler et enregistrer.",
    },
    sections: [
      {
        title: { en: "Your first document", fr: "Ton premier document" },
        body: {
          en: "A word processor, like Word, LibreOffice Writer or Google Docs, is an app for writing. Open it and choose a blank document.\nThe blinking line is the cursor: it shows where your next letter will appear. Click anywhere in your text to move it.",
          fr: "Un traitement de texte, comme Word, LibreOffice Writer ou Google Docs, est une application pour écrire. Ouvre-le et choisis un document vierge.\nLa petite ligne qui clignote est le curseur : il montre où ta prochaine lettre va apparaître. Clique n'importe où dans ton texte pour le déplacer.",
        },
      },
      {
        title: { en: "Select, then change", fr: "Sélectionner, puis modifier" },
        body: {
          en: "To change words, select them first: hold the left button and drag over them, or double-click one word. The words turn blue.\nNow you can make them bold with [[Ctrl]] + [[B]], make them bigger with the size box, or erase them with [[Backspace]].",
          fr: "Pour modifier des mots, sélectionne-les d'abord : garde le bouton gauche enfoncé et glisse dessus, ou double-clique sur un mot. Les mots deviennent bleus.\nTu peux alors les mettre en gras avec [[Ctrl]] + [[G]] (ou [[Ctrl]] + [[B]] si le logiciel est en anglais), les agrandir avec la case de taille, ou les effacer avec [[Retour arrière]].",
        },
      },
      {
        title: { en: "Copy, paste and undo", fr: "Copier, coller et annuler" },
        body: {
          en: "- [[Ctrl]] + [[C]] copies what you selected.\n- [[Ctrl]] + [[V]] pastes it where the cursor is.\n- [[Ctrl]] + [[X]] cuts it, so you can move it somewhere else.\n- [[Ctrl]] + [[Z]] undoes your last change. Every writer uses it.",
          fr: "- [[Ctrl]] + [[C]] copie ce que tu as sélectionné.\n- [[Ctrl]] + [[V]] le colle là où est le curseur.\n- [[Ctrl]] + [[X]] le coupe, pour le déplacer ailleurs.\n- [[Ctrl]] + [[Z]] annule ta dernière modification. Tous ceux qui écrivent l'utilisent.",
        },
      },
      {
        title: { en: "Check and save", fr: "Relire et enregistrer" },
        body: {
          en: "Read your text again before you finish. A red wavy line under a word means it may be spelled wrong: right-click it to see suggestions.\nThen save your document in your folder with a clear name.",
          fr: "Relis ton texte avant de finir. Une ligne rouge ondulée sous un mot veut dire qu'il est peut-être mal écrit : fais un clic droit dessus pour voir des suggestions.\nEnsuite, enregistre ton document dans ton dossier avec un nom clair.",
        },
      },
    ],
    words: [
      { term: { en: "Word processor", fr: "Traitement de texte" }, def: { en: "An app for writing documents.", fr: "Une application pour écrire des documents." } },
      { term: { en: "Select", fr: "Sélectionner" }, def: { en: "Choose text so you can change it.", fr: "Choisir du texte pour le modifier." } },
      { term: { en: "Paste", fr: "Coller" }, def: { en: "Put copied text where the cursor is.", fr: "Mettre le texte copié là où est le curseur." } },
      { term: { en: "Undo", fr: "Annuler" }, def: { en: "Take back your last change.", fr: "Revenir sur ta dernière modification." } },
    ],
    activity: {
      title: { en: "Three sentences", fr: "Trois phrases" },
      steps: {
        en: ["Write three sentences about your school.", "Make the first sentence bold.", "Copy the last sentence and paste it at the top. Then undo the paste.", "Save the document in your folder."],
        fr: ["Écris trois phrases sur ton école.", "Mets la première phrase en gras.", "Copie la dernière phrase et colle-la en haut. Puis annule le collage.", "Enregistre le document dans ton dossier."],
      },
    },
    quiz: [
      {
        q: { en: "Before you make a word bold, you must…", fr: "Avant de mettre un mot en gras, tu dois…" },
        options: { en: ["Select it", "Save the file", "Restart the computer"], fr: ["Le sélectionner", "Enregistrer le fichier", "Redémarrer l'ordinateur"] },
        answer: 0,
        why: { en: "The computer changes only the text you selected.", fr: "L'ordinateur modifie seulement le texte sélectionné." },
      },
      {
        q: { en: "What does Ctrl + Z do?", fr: "Que fait Ctrl + Z ?" },
        options: { en: ["Undoes the last change", "Closes the app", "Prints the page"], fr: ["Annule la dernière modification", "Ferme l'application", "Imprime la page"] },
        answer: 0,
        why: { en: "Ctrl + Z takes back what you just did.", fr: "Ctrl + Z revient sur ce que tu viens de faire." },
      },
      {
        q: { en: "A red wavy line under a word means…", fr: "Une ligne rouge ondulée sous un mot veut dire…" },
        options: {
          en: ["The word may be spelled wrong", "The word is bold", "The file is saved"],
          fr: ["Le mot est peut-être mal écrit", "Le mot est en gras", "Le fichier est enregistré"],
        },
        answer: 0,
        why: { en: "Right-click the word to see suggestions.", fr: "Fais un clic droit sur le mot pour voir des suggestions." },
      },
    ],
  },

  {
    id: "internet",
    icon: "globe",
    minutes: 15,
    title: { en: "The internet and the web", fr: "Internet et le Web" },
    goal: {
      en: "Open web pages, search with good words and check if information is true.",
      fr: "Ouvrir des pages web, chercher avec de bons mots et vérifier si une information est vraie.",
    },
    sections: [
      {
        title: { en: "A network of computers", fr: "Un réseau d'ordinateurs" },
        body: {
          en: "The internet connects millions of computers and phones around the world, through cables, phone towers and satellites. The web is all the pages you can visit on the internet.\nSometimes a lab is offline. That is fine: many things, like this app, still work without the internet.",
          fr: "Internet relie des millions d'ordinateurs et de téléphones dans le monde, grâce à des câbles, des antennes et des satellites. Le Web, ce sont toutes les pages que tu peux visiter sur Internet.\nParfois, une salle est hors ligne. Ce n'est pas grave : beaucoup de choses, comme cette application, marchent sans Internet.",
        },
      },
      {
        title: { en: "The browser and addresses", fr: "Le navigateur et les adresses" },
        body: {
          en: "A browser, like Chrome, is the app that opens web pages. Every page has an address, shown in the bar at the top, such as wikipedia.org.\nType an address and press [[Enter]] to go there. Use the back arrow to return to the page before.",
          fr: "Un navigateur, comme Chrome, est l'application qui ouvre les pages web. Chaque page a une adresse, affichée dans la barre en haut, comme wikipedia.org.\nTape une adresse et appuie sur [[Entrée]] pour y aller. Utilise la flèche de retour pour revenir à la page précédente.",
        },
      },
      {
        title: { en: "Searching well", fr: "Bien chercher" },
        body: {
          en: "A search engine finds pages for you. Use a few strong words instead of a long sentence: write solar panel how it works instead of please tell me everything about the sun.\nRead the title and the website name before you click. Open two or three results and compare them.",
          fr: "Un moteur de recherche trouve des pages pour toi. Utilise quelques mots forts plutôt qu'une longue phrase : écris panneau solaire fonctionnement plutôt que dis-moi tout sur le soleil s'il te plaît.\nLis le titre et le nom du site avant de cliquer. Ouvre deux ou trois résultats et compare-les.",
        },
      },
      {
        title: { en: "Is it true?", fr: "Est-ce vrai ?" },
        body: {
          en: "Anyone can put things on the web, so not everything is true. Ask yourself:\n- Who wrote this?\n- Is it recent?\n- Do other good sites say the same thing?\nIf you are not sure, ask your teacher or check a book.",
          fr: "Tout le monde peut publier sur le Web, alors tout n'est pas vrai. Demande-toi :\n- Qui a écrit ceci ?\n- Est-ce récent ?\n- D'autres bons sites disent-ils la même chose ?\nSi tu n'es pas sûr, demande à ton enseignant ou vérifie dans un livre.",
        },
      },
    ],
    words: [
      { term: { en: "Internet", fr: "Internet" }, def: { en: "The network that connects computers around the world.", fr: "Le réseau qui relie les ordinateurs du monde entier." } },
      { term: { en: "Browser", fr: "Navigateur" }, def: { en: "The app that opens web pages.", fr: "L'application qui ouvre les pages web." } },
      { term: { en: "Address", fr: "Adresse" }, def: { en: "Where a web page lives, like wikipedia.org.", fr: "L'endroit où se trouve une page web, comme wikipedia.org." } },
      { term: { en: "Search engine", fr: "Moteur de recherche" }, def: { en: "A website that finds other pages.", fr: "Un site qui trouve d'autres pages." } },
    ],
    activity: {
      title: { en: "Three strong words", fr: "Trois mots forts" },
      steps: {
        en: ["If your lab is online, search how solar panels work using three words, and compare two results.", "If your lab is offline, write on paper the three words you would search to learn how rain forms."],
        fr: ["Si ta salle est en ligne, cherche comment marchent les panneaux solaires avec trois mots, et compare deux résultats.", "Si ta salle est hors ligne, écris sur papier les trois mots que tu chercherais pour savoir comment se forme la pluie."],
      },
    },
    quiz: [
      {
        q: { en: "What is a browser?", fr: "Qu'est-ce qu'un navigateur ?" },
        options: { en: ["An app that opens web pages", "A cable", "A kind of keyboard"], fr: ["Une application qui ouvre les pages web", "Un câble", "Un type de clavier"] },
        answer: 0,
        why: { en: "Chrome is a browser. It shows web pages.", fr: "Chrome est un navigateur. Il affiche les pages web." },
      },
      {
        q: { en: "Which search works best?", fr: "Quelle recherche marche le mieux ?" },
        options: {
          en: ["mango tree grow", "please can you tell me all about every tree", "hello"],
          fr: ["manguier planter", "s'il te plaît dis-moi tout sur tous les arbres", "bonjour"],
        },
        answer: 0,
        why: { en: "A few strong words find better pages than a long sentence.", fr: "Quelques mots forts trouvent de meilleures pages qu'une longue phrase." },
      },
      {
        q: { en: "How can you check if information is true?", fr: "Comment vérifier si une information est vraie ?" },
        options: {
          en: ["Compare it with other good sources", "Believe the first site", "Trust anything with pictures"],
          fr: ["La comparer avec d'autres bonnes sources", "Croire le premier site", "Croire tout ce qui a des images"],
        },
        answer: 0,
        why: { en: "When several good sources agree, the information is more likely true.", fr: "Quand plusieurs bonnes sources sont d'accord, l'information a plus de chances d'être vraie." },
      },
    ],
  },

  {
    id: "safety",
    icon: "shield",
    minutes: 15,
    title: { en: "Staying safe and kind online", fr: "En sécurité et respectueux en ligne" },
    goal: {
      en: "Protect your private information, make strong passwords and treat people well.",
      fr: "Protéger tes informations privées, créer des mots de passe solides et bien traiter les autres.",
    },
    sections: [
      {
        title: { en: "Keep personal information private", fr: "Garde tes informations privées" },
        body: {
          en: "Personal information is anything that tells strangers who you are or where to find you: your full name, address, school, phone number or photos.\nDo not share it online with people you do not know in real life. Ask a trusted adult first.",
          fr: "Les informations personnelles, c'est tout ce qui dit à des inconnus qui tu es ou où te trouver : ton nom complet, ton adresse, ton école, ton numéro de téléphone ou tes photos.\nNe les partage pas en ligne avec des personnes que tu ne connais pas dans la vraie vie. Demande d'abord à un adulte de confiance.",
        },
      },
      {
        title: { en: "Strong passwords", fr: "Des mots de passe solides" },
        body: {
          en: "A password is the key to your account. A strong password is long and hard to guess: put three or four random words together, like mango-rain-bicycle-blue.\nNever use your name or birthday. Do not share your password with friends, only with a parent or teacher when needed.",
          fr: "Un mot de passe est la clé de ton compte. Un mot de passe solide est long et difficile à deviner : mets ensemble trois ou quatre mots au hasard, comme mangue-pluie-vélo-bleu.\nN'utilise jamais ton nom ni ta date de naissance. Ne partage pas ton mot de passe avec tes amis, seulement avec un parent ou un enseignant si besoin.",
        },
      },
      {
        title: { en: "Tricks and strange messages", fr: "Pièges et messages bizarres" },
        body: {
          en: "Some messages try to trick you: You won a phone! Click here. Or: Send me your password.\nIf something is too good to be true, or makes you hurry or feel scared, do not click. Close it and tell an adult.",
          fr: "Certains messages essaient de te piéger : Tu as gagné un téléphone ! Clique ici. Ou : Envoie-moi ton mot de passe.\nSi quelque chose est trop beau pour être vrai, ou te pousse à te dépêcher ou à avoir peur, ne clique pas. Ferme-le et préviens un adulte.",
        },
      },
      {
        title: { en: "Be kind", fr: "Sois gentil" },
        body: {
          en: "Behind every screen there is a real person with feelings. Write online only what you would say face to face.\nIf someone is mean to you or to a friend online, do not answer back. Keep the message and tell a trusted adult.",
          fr: "Derrière chaque écran, il y a une vraie personne avec des sentiments. Écris en ligne seulement ce que tu dirais en face.\nSi quelqu'un est méchant avec toi ou avec un ami en ligne, ne réponds pas. Garde le message et parle à un adulte de confiance.",
        },
      },
    ],
    words: [
      { term: { en: "Personal information", fr: "Informations personnelles" }, def: { en: "Things that tell who you are or where you live.", fr: "Ce qui dit qui tu es ou où tu habites." } },
      { term: { en: "Password", fr: "Mot de passe" }, def: { en: "A secret key that opens your account.", fr: "Une clé secrète qui ouvre ton compte." } },
      { term: { en: "Scam", fr: "Arnaque" }, def: { en: "A trick to steal money or information.", fr: "Un piège pour voler de l'argent ou des informations." } },
      { term: { en: "Trusted adult", fr: "Adulte de confiance" }, def: { en: "A parent, teacher or family member who helps you.", fr: "Un parent, un enseignant ou un proche qui t'aide." } },
    ],
    activity: {
      title: { en: "Practice password", fr: "Mot de passe d'entraînement" },
      steps: {
        en: ["On paper, make a practice password from four random words. Do not use it for a real account.", "Explain to a friend why it is hard to guess."],
        fr: ["Sur papier, crée un mot de passe d'entraînement avec quatre mots au hasard. Ne l'utilise pas pour un vrai compte.", "Explique à un ami pourquoi il est difficile à deviner."],
      },
    },
    quiz: [
      {
        q: { en: "Which password is the strongest?", fr: "Quel mot de passe est le plus solide ?" },
        options: { en: ["marie2012", "mango-rain-bicycle-blue", "123456"], fr: ["marie2012", "mangue-pluie-vélo-bleu", "123456"] },
        answer: 1,
        why: { en: "Long passwords made of random words are hard to guess.", fr: "Les longs mots de passe faits de mots au hasard sont difficiles à deviner." },
      },
      {
        q: { en: "A message says you won a prize. You should…", fr: "Un message dit que tu as gagné un prix. Tu dois…" },
        options: { en: ["Click quickly", "Close it and tell an adult", "Send your address"], fr: ["Cliquer vite", "Le fermer et prévenir un adulte", "Envoyer ton adresse"] },
        answer: 1,
        why: { en: "Surprise prizes are a common trick.", fr: "Les prix surprises sont un piège courant." },
      },
      {
        q: { en: "Someone is mean to you online. What do you do?", fr: "Quelqu'un est méchant avec toi en ligne. Que fais-tu ?" },
        options: {
          en: ["Keep the message and tell a trusted adult", "Write something mean back", "Keep it a secret"],
          fr: ["Garder le message et parler à un adulte de confiance", "Répondre méchamment", "Le garder secret"],
        },
        answer: 0,
        why: { en: "An adult can help, and the message shows what happened.", fr: "Un adulte peut t'aider, et le message montre ce qui s'est passé." },
      },
    ],
  },

  {
    id: "how-computers-think",
    track: "cs",
    icon: "steps",
    minutes: 20,
    title: { en: "How computers think", fr: "Comment pense un ordinateur" },
    goal: {
      en: "Understand bits, algorithms, loops and conditions: the first ideas of coding.",
      fr: "Comprendre les bits, les algorithmes, les boucles et les conditions : les premières idées du code.",
    },
    sections: [
      {
        title: { en: "Zeros and ones", fr: "Des zéros et des uns" },
        body: {
          en: "Inside, a computer understands only two signals: on and off. We write them as 1 and 0. Each 0 or 1 is called a bit.\nWith enough bits, a computer can store letters, numbers, pictures and music. The letter A, for example, is stored as 01000001.",
          fr: "À l'intérieur, un ordinateur ne comprend que deux signaux : allumé et éteint. On les écrit 1 et 0. Chaque 0 ou 1 s'appelle un bit.\nAvec assez de bits, un ordinateur peut garder des lettres, des chiffres, des images et de la musique. La lettre A, par exemple, est enregistrée comme 01000001.",
        },
      },
      {
        title: { en: "Step-by-step instructions", fr: "Des instructions étape par étape" },
        body: {
          en: "An algorithm is a list of steps to finish a job, in the right order. A recipe for rice is an algorithm.\nComputers need very exact steps. If one step is missing or in the wrong place, the result is wrong. People who write these steps for computers are called programmers.",
          fr: "Un algorithme est une liste d'étapes pour finir un travail, dans le bon ordre. Une recette de riz est un algorithme.\nLes ordinateurs ont besoin d'étapes très précises. Si une étape manque ou n'est pas à sa place, le résultat est faux. Les personnes qui écrivent ces étapes pour les ordinateurs s'appellent des programmeurs.",
        },
      },
      {
        title: { en: "Repeat and decide", fr: "Répéter et choisir" },
        body: {
          en: "Two ideas make programs powerful.\n- A loop repeats steps. Repeat 4 times: walk 10 steps, turn right. That draws a square.\n- A condition makes a choice. If it is raining, take an umbrella. Otherwise, take a hat.\nWith steps, loops and conditions you can describe almost any job.",
          fr: "Deux idées rendent les programmes puissants.\n- Une boucle répète des étapes. Répète 4 fois : avance de 10 pas, tourne à droite. Cela dessine un carré.\n- Une condition fait un choix. S'il pleut, prends un parapluie. Sinon, prends un chapeau.\nAvec des étapes, des boucles et des conditions, tu peux décrire presque tous les travaux.",
        },
      },
    ],
    words: [
      { term: { en: "Bit", fr: "Bit" }, def: { en: "A 0 or a 1, the smallest piece of computer information.", fr: "Un 0 ou un 1, la plus petite information de l'ordinateur." } },
      { term: { en: "Algorithm", fr: "Algorithme" }, def: { en: "Steps in the right order to finish a job.", fr: "Des étapes dans le bon ordre pour finir un travail." } },
      { term: { en: "Loop", fr: "Boucle" }, def: { en: "Steps that repeat.", fr: "Des étapes qui se répètent." } },
      { term: { en: "Condition", fr: "Condition" }, def: { en: "A choice: if this, then that.", fr: "Un choix : si ceci, alors cela." } },
    ],
    activity: {
      title: { en: "Be the computer", fr: "Joue à l'ordinateur" },
      steps: {
        en: ["A friend writes exact steps to walk from the door to your seat.", "Follow the steps exactly, even if they are wrong.", "Fix the steps together until they work."],
        fr: ["Un ami écrit des étapes précises pour aller de la porte à ta place.", "Suis les étapes exactement, même si elles sont fausses.", "Corrigez les étapes ensemble jusqu'à ce qu'elles marchent."],
      },
    },
    quiz: [
      {
        q: { en: "What is a bit?", fr: "Qu'est-ce qu'un bit ?" },
        options: { en: ["A 0 or a 1", "A small keyboard", "A web page"], fr: ["Un 0 ou un 1", "Un petit clavier", "Une page web"] },
        answer: 0,
        why: { en: "Computers store everything as bits: zeros and ones.", fr: "Les ordinateurs gardent tout sous forme de bits : des zéros et des uns." },
      },
      {
        q: { en: "What is an algorithm?", fr: "Qu'est-ce qu'un algorithme ?" },
        options: {
          en: ["Steps in the right order to finish a job", "A kind of screen", "A password"],
          fr: ["Des étapes dans le bon ordre pour finir un travail", "Un type d'écran", "Un mot de passe"],
        },
        answer: 0,
        why: { en: "A recipe is a good example of an algorithm.", fr: "Une recette est un bon exemple d'algorithme." },
      },
      {
        q: { en: "Repeat 4 times: walk, turn right. This uses…", fr: "Répète 4 fois : avance, tourne à droite. On utilise…" },
        options: { en: ["A loop", "A file", "A browser"], fr: ["Une boucle", "Un fichier", "Un navigateur"] },
        answer: 0,
        why: { en: "Repeating steps is called a loop.", fr: "Répéter des étapes s'appelle une boucle." },
      },
    ],
  },

  {
    id: "ai-helpers",
    icon: "spark",
    minutes: 10,
    title: { en: "Using AI helpers wisely", fr: "Bien utiliser les assistants IA" },
    goal: {
      en: "Know what an AI helper can do, check its answers and keep your information private.",
      fr: "Savoir ce que peut faire un assistant IA, vérifier ses réponses et garder tes informations privées.",
    },
    sections: [
      {
        title: { en: "What is an AI helper?", fr: "Qu'est-ce qu'un assistant IA ?" },
        body: {
          en: "An AI helper, like the one in this app, is a program that learned from a huge amount of text. It can explain ideas, give examples and ask you questions.\nWhen it can, it runs right here on this computer, so it also works without internet.",
          fr: "Un assistant IA, comme celui de cette application, est un programme qui a appris à partir d'une énorme quantité de textes. Il peut expliquer des idées, donner des exemples et te poser des questions.\nQuand c'est possible, il fonctionne ici même, sur cet ordinateur : il marche donc aussi sans Internet.",
        },
      },
      {
        title: { en: "It can make mistakes", fr: "Il peut se tromper" },
        body: {
          en: "AI helpers sound sure of themselves, even when they are wrong. Treat an answer like advice from a classmate: useful, but check it.\nCompare it with your lesson, a book or your teacher, especially for numbers, names and dates.",
          fr: "Les assistants IA ont l'air sûrs d'eux, même quand ils se trompent. Prends une réponse comme le conseil d'un camarade : utile, mais à vérifier.\nCompare-la avec ta leçon, un livre ou ton enseignant, surtout pour les chiffres, les noms et les dates.",
        },
      },
      {
        title: { en: "Use it to learn, not to copy", fr: "Pour apprendre, pas pour copier" },
        body: {
          en: "Ask it to explain something more simply, to give you an example, or to quiz you. Then write your own answer in your own words.\nNever type private information, like your password or address, into any AI helper.",
          fr: "Demande-lui d'expliquer plus simplement, de te donner un exemple ou de te poser des questions. Ensuite, écris ta propre réponse avec tes propres mots.\nNe tape jamais d'informations privées, comme ton mot de passe ou ton adresse, dans un assistant IA.",
        },
      },
    ],
    words: [
      { term: { en: "AI", fr: "IA" }, def: { en: "Artificial intelligence: programs that learn from examples.", fr: "Intelligence artificielle : des programmes qui apprennent à partir d'exemples." } },
      { term: { en: "Check", fr: "Vérifier" }, def: { en: "Make sure something is true using another source.", fr: "S'assurer qu'une chose est vraie avec une autre source." } },
      { term: { en: "Private", fr: "Privé" }, def: { en: "Only for you and the people you trust.", fr: "Seulement pour toi et les personnes de confiance." } },
    ],
    activity: {
      title: { en: "Two explanations", fr: "Deux explications" },
      steps: {
        en: ["Ask the helper: What is a folder?", "Then ask: Explain what a folder is for a 7-year-old.", "Which answer is clearer? Check one fact with the Files and folders lesson."],
        fr: ["Demande à l'assistant : Qu'est-ce qu'un dossier ?", "Puis demande : Explique ce qu'est un dossier à un enfant de 7 ans.", "Quelle réponse est la plus claire ? Vérifie une information avec la leçon Fichiers et dossiers."],
      },
    },
    quiz: [
      {
        q: { en: "AI helpers…", fr: "Les assistants IA…" },
        options: { en: ["Can make mistakes", "Are always right", "Know your password"], fr: ["Peuvent se tromper", "Ont toujours raison", "Connaissent ton mot de passe"] },
        answer: 0,
        why: { en: "Always check important answers with another source.", fr: "Vérifie toujours les réponses importantes avec une autre source." },
      },
      {
        q: { en: "What is the best way to use AI for homework?", fr: "Quelle est la meilleure façon d'utiliser l'IA pour les devoirs ?" },
        options: {
          en: ["Ask it to explain, then write your own answer", "Copy its answer", "Give it your password"],
          fr: ["Lui demander d'expliquer, puis écrire ta propre réponse", "Copier sa réponse", "Lui donner ton mot de passe"],
        },
        answer: 0,
        why: { en: "You learn when you put the idea in your own words.", fr: "Tu apprends quand tu dis l'idée avec tes propres mots." },
      },
      {
        q: { en: "What should you never type into an AI helper?", fr: "Que ne faut-il jamais taper dans un assistant IA ?" },
        options: { en: ["Your password", "A question about folders", "The word hello"], fr: ["Ton mot de passe", "Une question sur les dossiers", "Le mot bonjour"] },
        answer: 0,
        why: { en: "Passwords and private details stay private.", fr: "Les mots de passe et les informations privées restent privés." },
      },
    ],
  },
];

export const TRACKS = [
  { id: "basics", title: "trackBasics" },
  { id: "office", title: "trackOffice" },
  { id: "cs", title: "trackCs" },
];

const ALL_LESSONS = [...BASIC_LESSONS, ...OFFICE_LESSONS, ...CS_LESSONS].map((lesson) => ({ track: "basics", ...lesson }));

/** Every lesson, in the order learners meet them: group by group. */
export const LESSONS = TRACKS.flatMap((track) => ALL_LESSONS.filter((lesson) => lesson.track === track.id));

export function getLesson(id) {
  return LESSONS.find((l) => l.id === id) || null;
}
