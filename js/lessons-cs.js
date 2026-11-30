// Computer science lessons, in English and French. Same format as lessons.js.
// They follow the "How computers think" lesson (bits, algorithms, loops and
// conditions) and use the Code tool in the Workshop.
//
// `studio` names the Workshop tool that goes with the lesson.

export const CS_LESSONS = [
  {
    id: "variables-data",
    track: "cs",
    icon: "box",
    minutes: 15,
    title: { en: "Variables and data", fr: "Les variables et les données" },
    goal: {
      en: "Explain what a variable is, and name the main kinds of data a program uses.",
      fr: "Expliquer ce qu'est une variable, et nommer les principaux types de données d'un programme.",
    },
    sections: [
      {
        title: { en: "A box with a label", fr: "Une boîte avec une étiquette" },
        body: {
          en: "A program has to remember things: a score, a name, a price. It keeps each one in a variable.\nThink of a variable as a box with a label on it. The label is the name of the variable. What is inside the box is its value.\nA box labelled age can hold the value 12. On your next birthday, you take out 12 and put in 13. The label stays the same, but the value changes. That is why it is called a variable: its value can vary.",
          fr: "Un programme doit se souvenir de certaines choses : un score, un nom, un prix. Il garde chacune dans une variable.\nImagine une variable comme une boîte avec une étiquette. L'étiquette est le nom de la variable. Ce qu'il y a dans la boîte est sa valeur.\nUne boîte étiquetée age peut contenir la valeur 12. À ton prochain anniversaire, tu enlèves 12 et tu mets 13. L'étiquette reste la même, mais la valeur change. C'est pour cela qu'on l'appelle une variable : sa valeur peut varier.",
        },
      },
      {
        title: { en: "Kinds of data", fr: "Les types de données" },
        body: {
          en: "Data is the information a program works with. There are a few main kinds.\n- Numbers, like 12 or 3.5. The computer can add and compare them.\n- Text, like Marie or Good morning. Programmers call a piece of text a string, and write it between quotation marks.\n- True or false. Is it raining? Is the door open? There are only two possible answers.\nThe kind matters. The computer can add 5 and 3. It cannot add 5 and the word mango.",
          fr: "Les données sont les informations avec lesquelles un programme travaille. Il en existe quelques grands types.\n- Les nombres, comme 12 ou 3,5. L'ordinateur peut les additionner et les comparer.\n- Le texte, comme Marie ou Bonjour. Les programmeurs appellent un morceau de texte une chaîne, et l'écrivent entre guillemets.\n- Vrai ou faux. Est-ce qu'il pleut ? Est-ce que la porte est ouverte ? Il n'y a que deux réponses possibles.\nLe type compte. L'ordinateur peut additionner 5 et 3. Il ne peut pas additionner 5 et le mot mangue.",
        },
      },
      {
        title: { en: "Lists", fr: "Les listes" },
        body: {
          en: "Sometimes one box is not enough. A list keeps many values together, in order, under one name.\nA list called marks could hold 7, 9, 6 and 8. A list called friends could hold three names.\nLists and loops work well together. A loop can visit every value in a list, one after another: for each mark in the list, add it to the total. With four marks or four thousand, the program is the same.",
          fr: "Parfois, une seule boîte ne suffit pas. Une liste garde plusieurs valeurs ensemble, dans l'ordre, sous un seul nom.\nUne liste appelée notes peut contenir 7, 9, 6 et 8. Une liste appelée amis peut contenir trois prénoms.\nLes listes et les boucles vont bien ensemble. Une boucle peut passer par chaque valeur d'une liste, l'une après l'autre : pour chaque note de la liste, ajoute-la au total. Avec quatre notes ou quatre mille, le programme est le même.",
        },
      },
      {
        title: { en: "You have already used variables", fr: "Tu as déjà utilisé des variables" },
        body: {
          en: "A cell in a spreadsheet is like a variable. Its label is its name, such as B2. Its value is what you typed in it.\nWhen a formula says =B2+B3, it uses the values inside those two boxes. Change the value in B2, and the result changes by itself.\nPrograms work the same way. You write the steps once, using the names of the variables. Then the program works for any values you put in the boxes.",
          fr: "Une cellule de tableur ressemble à une variable. Son étiquette est son nom, comme B2. Sa valeur est ce que tu as tapé dedans.\nQuand une formule dit =B2+B3, elle utilise les valeurs qui se trouvent dans ces deux boîtes. Change la valeur de B2, et le résultat change tout seul.\nLes programmes fonctionnent de la même façon. Tu écris les étapes une seule fois, avec les noms des variables. Ensuite, le programme marche pour toutes les valeurs que tu mets dans les boîtes.",
        },
      },
    ],
    words: [
      { term: { en: "Variable", fr: "Variable" }, def: { en: "A named box that holds a value. The value can change.", fr: "Une boîte avec un nom qui contient une valeur. La valeur peut changer." } },
      { term: { en: "Value", fr: "Valeur" }, def: { en: "What is inside a variable.", fr: "Ce qu'il y a dans une variable." } },
      { term: { en: "Data", fr: "Données" }, def: { en: "The information a program works with.", fr: "Les informations avec lesquelles un programme travaille." } },
      { term: { en: "List", fr: "Liste" }, def: { en: "Many values kept together, in order, under one name.", fr: "Plusieurs valeurs gardées ensemble, dans l'ordre, sous un seul nom." } },
    ],
    activity: {
      title: { en: "Paper boxes", fr: "Des boîtes en papier" },
      steps: {
        en: [
          "Take three pieces of paper. Write a label on each: name, age, likes mangoes.",
          "Under each label, write your own value. Which is text, which is a number, and which is true or false?",
          "Swap papers with a friend. Change one value. The label stays the same.",
          "Together, write a list called fruits with four values.",
        ],
        fr: [
          "Prends trois morceaux de papier. Écris une étiquette sur chacun : prénom, âge, aime les mangues.",
          "Sous chaque étiquette, écris ta propre valeur. Laquelle est un texte, laquelle est un nombre, et laquelle est vrai ou faux ?",
          "Échange tes papiers avec un ami. Change une valeur. L'étiquette reste la même.",
          "Ensemble, écrivez une liste appelée fruits avec quatre valeurs.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "What is a variable?", fr: "Qu'est-ce qu'une variable ?" },
        options: {
          en: ["A kind of keyboard", "A named box that holds a value", "A broken program"],
          fr: ["Un type de clavier", "Une boîte avec un nom qui contient une valeur", "Un programme cassé"],
        },
        answer: 1,
        why: { en: "The name stays the same, and the value inside can change.", fr: "Le nom reste le même, et la valeur à l'intérieur peut changer." },
      },
      {
        q: { en: "Is it raining? What kind of data is the answer?", fr: "Est-ce qu'il pleut ? De quel type de données est la réponse ?" },
        options: { en: ["A number", "A list", "True or false"], fr: ["Un nombre", "Une liste", "Vrai ou faux"] },
        answer: 2,
        why: { en: "There are only two possible answers: true or false.", fr: "Il n'y a que deux réponses possibles : vrai ou faux." },
      },
      {
        q: { en: "What is a list good for?", fr: "À quoi sert une liste ?" },
        options: {
          en: ["Keeping many values together under one name", "Turning the computer off", "Making the screen brighter"],
          fr: ["Garder plusieurs valeurs ensemble sous un seul nom", "Éteindre l'ordinateur", "Rendre l'écran plus lumineux"],
        },
        answer: 0,
        why: { en: "A list holds many values in order, like all the marks of a class.", fr: "Une liste garde plusieurs valeurs dans l'ordre, comme toutes les notes d'une classe." },
      },
    ],
  },

  {
    id: "first-program",
    track: "cs",
    studio: "code",
    icon: "code",
    minutes: 25,
    title: { en: "Your first program", fr: "Ton premier programme" },
    goal: {
      en: "Write a short program that draws a shape, using commands, a loop and a variable.",
      fr: "Écrire un petit programme qui dessine une forme, avec des commandes, une boucle et une variable.",
    },
    sections: [
      {
        title: { en: "Give orders to the turtle", fr: "Donne des ordres à la tortue" },
        body: {
          en: "In the Code tool of the Workshop, a small turtle holds a pen. When it moves, it draws a line. You tell it what to do with commands.\nWrite one command on each line. The computer runs them from top to bottom, in order.\n- forward 50 moves the turtle 50 steps ahead.\n- back 50 moves it 50 steps back.\n- right 90 turns it to the right. 90 is a quarter turn.\n- left 90 turns it to the left.\n- color red changes the pen colour. You can use red, blue, green, yellow, orange, purple, black and pink.\n- penup lifts the pen, so the turtle moves without drawing. pendown puts it back.\n- say \"Hello\" shows a message.\nA line that starts with # is a note for people. The computer skips it.",
          fr: "Dans l'outil Code de l'Atelier, une petite tortue tient un stylo. Quand elle avance, elle trace un trait. Tu lui dis quoi faire avec des commandes.\nÉcris une commande par ligne. L'ordinateur les exécute de haut en bas, dans l'ordre.\n- avance 50 fait avancer la tortue de 50 pas.\n- recule 50 la fait reculer de 50 pas.\n- droite 90 la fait tourner à droite. 90, c'est un quart de tour.\n- gauche 90 la fait tourner à gauche.\n- couleur rouge change la couleur du stylo. Tu peux utiliser rouge, bleu, vert, jaune, orange, violet, noir et rose.\n- lève soulève le stylo, pour que la tortue avance sans dessiner. baisse le repose.\n- dis \"Bonjour\" affiche un message.\nUne ligne qui commence par # est une note pour les personnes. L'ordinateur la saute.",
        },
      },
      {
        title: { en: "A square with a loop", fr: "Un carré avec une boucle" },
        body: {
          en: "A square has four equal sides. You could write forward 50 and right 90 four times. That is eight lines.\nA loop does it in one line.\n- repeat 4 [ forward 50 right 90 ]\nThe commands between the square brackets [ and ] are repeated 4 times. Press Run and watch the turtle draw the square.\nNow change the 4 to 3 and the 90 to 120. What shape do you get?",
          fr: "Un carré a quatre côtés égaux. Tu pourrais écrire avance 50 et droite 90 quatre fois. Cela fait huit lignes.\nUne boucle le fait en une seule ligne.\n- répète 4 [ avance 50 droite 90 ]\nLes commandes entre les crochets [ et ] sont répétées 4 fois. Appuie sur Exécuter et regarde la tortue dessiner le carré.\nMaintenant, remplace le 4 par 3 et le 90 par 120. Quelle forme obtiens-tu ?",
        },
      },
      {
        title: { en: "Variables and choices", fr: "Variables et choix" },
        body: {
          en: "A variable lets you change your whole drawing in one place. The word let makes a variable.\n- let size = 50\n- repeat 4 [ forward size right 90 ]\nChange 50 to 100 and run it again. The square is twice as big, and you changed only one number.\nA condition lets the program choose.\n- if size > 40 [ color red ] else [ color blue ]\nIf the size is more than 40, the pen is red. Otherwise, it is blue.",
          fr: "Une variable te permet de changer tout ton dessin à un seul endroit. Le mot soit crée une variable.\n- soit taille = 50\n- répète 4 [ avance taille droite 90 ]\nRemplace 50 par 100 et exécute de nouveau. Le carré est deux fois plus grand, et tu n'as changé qu'un seul nombre.\nUne condition permet au programme de choisir.\n- si taille > 40 [ couleur rouge ] sinon [ couleur bleu ]\nSi la taille est plus grande que 40, le stylo est rouge. Sinon, il est bleu.",
        },
      },
      {
        title: { en: "The same ideas everywhere", fr: "Les mêmes idées partout" },
        body: {
          en: "The turtle language is small, but the ideas are real. Programmers around the world use languages such as Python, JavaScript and Scratch. With them they build websites, games, phone apps and tools for banks and hospitals.\nThe words are different in each language. The ideas are the same ones you just used: commands in order, loops, variables and conditions.\nIn the Code tool, the commands work in English and in French. In most real languages, the commands are in English. So every new English word you learn here will help you later.",
          fr: "Le langage de la tortue est petit, mais ses idées sont bien réelles. Les programmeurs du monde entier utilisent des langages comme Python, JavaScript et Scratch. Avec eux, ils construisent des sites web, des jeux, des applications pour téléphone et des outils pour les banques et les hôpitaux.\nLes mots sont différents dans chaque langage. Les idées sont celles que tu viens d'utiliser : des commandes dans l'ordre, des boucles, des variables et des conditions.\nDans l'outil Code, les commandes marchent en français et en anglais. Dans la plupart des vrais langages, les commandes sont en anglais : forward veut dire avance, repeat veut dire répète. Chaque mot anglais que tu apprends ici t'aidera plus tard.",
        },
      },
    ],
    words: [
      { term: { en: "Program", fr: "Programme" }, def: { en: "A list of commands that a computer follows.", fr: "Une liste de commandes que l'ordinateur suit." } },
      { term: { en: "Command", fr: "Commande" }, def: { en: "One order for the computer, like forward 50.", fr: "Un ordre pour l'ordinateur, comme avance 50." } },
      { term: { en: "Run", fr: "Exécuter" }, def: { en: "Tell the computer to follow your program.", fr: "Demander à l'ordinateur de suivre ton programme." } },
      { term: { en: "Programming language", fr: "Langage de programmation" }, def: { en: "The words and rules used to write programs.", fr: "Les mots et les règles pour écrire des programmes." } },
    ],
    activity: {
      title: { en: "Draw a house", fr: "Dessine une maison" },
      steps: {
        en: [
          "Open the Workshop in this app and choose Code.",
          "Type: repeat 4 [ forward 80 right 90 ]. Press Run. You have the walls.",
          "Add let size = 80 at the top, and use size in place of 80.",
          "Add a triangle on top for the roof. Hint: repeat 3, and turn 120.",
          "Change the colour of the roof, then change size to 40 and run again.",
          "Ask the helper to explain your program in simple words.",
        ],
        fr: [
          "Ouvre l'Atelier dans cette application et choisis Code.",
          "Tape : répète 4 [ avance 80 droite 90 ]. Appuie sur Exécuter. Tu as les murs.",
          "Ajoute soit taille = 80 tout en haut, et utilise taille à la place de 80.",
          "Ajoute un triangle au-dessus pour le toit. Indice : répète 3, et tourne de 120.",
          "Change la couleur du toit, puis mets taille à 40 et exécute de nouveau.",
          "Demande à l'assistant d'expliquer ton programme avec des mots simples.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "In what order does the computer run your commands?", fr: "Dans quel ordre l'ordinateur exécute-t-il tes commandes ?" },
        options: {
          en: ["From top to bottom", "From bottom to top", "In any order it likes"],
          fr: ["De haut en bas", "De bas en haut", "Dans l'ordre qu'il veut"],
        },
        answer: 0,
        why: { en: "The computer follows the lines one by one, starting at the top.", fr: "L'ordinateur suit les lignes une par une, en commençant par le haut." },
      },
      {
        q: { en: "What does repeat 4 [ forward 50 right 90 ] draw?", fr: "Que dessine répète 4 [ avance 50 droite 90 ] ?" },
        options: { en: ["A circle", "A straight line", "A square"], fr: ["Un cercle", "Un trait droit", "Un carré"] },
        answer: 2,
        why: { en: "Four equal sides and four quarter turns make a square.", fr: "Quatre côtés égaux et quatre quarts de tour font un carré." },
      },
      {
        q: { en: "What does let size = 50 do?", fr: "Que fait soit taille = 50 ?" },
        options: {
          en: ["It draws a line of 50 steps", "It makes a variable called size with the value 50", "It repeats the program 50 times"],
          fr: ["Elle trace un trait de 50 pas", "Elle crée une variable appelée taille avec la valeur 50", "Elle répète le programme 50 fois"],
        },
        answer: 1,
        why: { en: "let makes a box called size and puts 50 in it.", fr: "soit crée une boîte appelée taille et met 50 dedans." },
      },
    ],
  },

  {
    id: "debugging",
    track: "cs",
    studio: "code",
    icon: "bug",
    minutes: 15,
    title: { en: "Finding and fixing bugs", fr: "Trouver et corriger les bugs" },
    goal: {
      en: "Read an error message, find the mistake in a program and fix it step by step.",
      fr: "Lire un message d'erreur, trouver la faute dans un programme et la corriger étape par étape.",
    },
    sections: [
      {
        title: { en: "What is a bug?", fr: "Qu'est-ce qu'un bug ?" },
        body: {
          en: "A bug is a mistake in a program. The computer does exactly what you wrote, not what you meant. So one small mistake changes the result.\nThere are two kinds of bugs.\n- The computer does not understand a line. Maybe you typed forwrd in place of forward, or forgot a bracket. The program stops and shows an error message.\n- The program runs, but the result is wrong. You wanted a square, and you got a strange shape, because you turned 80 and not 90.\nFinding and fixing bugs is called debugging.",
          fr: "Un bug est une faute dans un programme. L'ordinateur fait exactement ce que tu as écrit, pas ce que tu voulais dire. Une petite faute change donc le résultat.\nIl y a deux sortes de bugs.\n- L'ordinateur ne comprend pas une ligne. Tu as peut-être tapé avanse à la place de avance, ou oublié un crochet. Le programme s'arrête et affiche un message d'erreur.\n- Le programme fonctionne, mais le résultat est faux. Tu voulais un carré, et tu obtiens une forme bizarre, parce que tu as tourné de 80 et non de 90.\nTrouver et corriger les bugs s'appelle le débogage.",
        },
      },
      {
        title: { en: "Read the error message", fr: "Lis le message d'erreur" },
        body: {
          en: "An error message is not a punishment. It is a clue from the computer.\nIn the Code tool, the message names the line where the computer got stuck, and says what it did not understand. Read it slowly, then look at that line.\n- Is every word spelled right?\n- Does every [ have a ] to close it?\n- Is there a number after forward and after right?\n- Did you make the variable with let before you used it?\nIf that line looks right, look at the line just above it.",
          fr: "Un message d'erreur n'est pas une punition. C'est un indice donné par l'ordinateur.\nDans l'outil Code, le message donne la ligne où l'ordinateur s'est arrêté, et dit ce qu'il n'a pas compris. Lis-le lentement, puis regarde cette ligne.\n- Est-ce que chaque mot est bien écrit ?\n- Est-ce que chaque [ a bien un ] pour le fermer ?\n- Y a-t-il un nombre après avance et après droite ?\n- As-tu créé la variable avec soit avant de l'utiliser ?\nSi cette ligne semble juste, regarde la ligne juste au-dessus.",
        },
      },
      {
        title: { en: "Small steps, one change at a time", fr: "De petits pas, un changement à la fois" },
        body: {
          en: "Good programmers do not write fifty lines and then press Run. They work in small steps.\n- Write two or three lines, then run. If it works, add a little more.\n- When something breaks, the bug is almost always in the lines you just added.\n- Change one thing at a time, then run again. If you change five things, you will not know which one fixed it.\n- Be the computer: read your program line by line, and draw with your finger what the turtle will do.",
          fr: "Les bons programmeurs n'écrivent pas cinquante lignes avant d'appuyer sur Exécuter. Ils avancent par petits pas.\n- Écris deux ou trois lignes, puis exécute. Si ça marche, ajoute encore un peu.\n- Quand quelque chose casse, le bug est presque toujours dans les lignes que tu viens d'ajouter.\n- Change une seule chose à la fois, puis exécute de nouveau. Si tu changes cinq choses, tu ne sauras pas laquelle a réparé le programme.\n- Joue à l'ordinateur : lis ton programme ligne par ligne, et trace avec ton doigt ce que la tortue va faire.",
        },
      },
      {
        title: { en: "Everyone makes bugs", fr: "Tout le monde fait des bugs" },
        body: {
          en: "Every programmer makes bugs, every day. Even the people who build the biggest apps in the world do. A bug does not mean you are bad at coding. Fixing it is how you learn.\nIf you are stuck, ask for help in a clever way. In the Code tool, ask the helper to explain the error message. Then fix the line yourself, with your own hands.\nYou can also explain your program out loud to a friend, line by line. Very often, you will find the bug before you finish talking.",
          fr: "Tous les programmeurs font des bugs, tous les jours. Même les personnes qui construisent les plus grandes applications du monde en font. Un bug ne veut pas dire que tu es mauvais en programmation. C'est en le corrigeant que tu apprends.\nSi tu es bloqué, demande de l'aide de façon maligne. Dans l'outil Code, demande à l'assistant d'expliquer le message d'erreur. Ensuite, corrige la ligne toi-même, de tes propres mains.\nTu peux aussi expliquer ton programme à voix haute à un ami, ligne par ligne. Très souvent, tu trouveras le bug avant d'avoir fini de parler.",
        },
      },
    ],
    words: [
      { term: { en: "Bug", fr: "Bug" }, def: { en: "A mistake in a program.", fr: "Une faute dans un programme." } },
      { term: { en: "Debugging", fr: "Débogage" }, def: { en: "Finding and fixing the mistakes in a program.", fr: "Trouver et corriger les fautes d'un programme." } },
      { term: { en: "Error message", fr: "Message d'erreur" }, def: { en: "A note from the computer that says where it got stuck.", fr: "Une note de l'ordinateur qui dit où il s'est arrêté." } },
      { term: { en: "Test", fr: "Tester" }, def: { en: "Run a program to check that it does what you want.", fr: "Exécuter un programme pour vérifier qu'il fait ce que tu veux." } },
    ],
    activity: {
      title: { en: "Bug hunt", fr: "La chasse aux bugs" },
      steps: {
        en: [
          "Open the Workshop in this app and choose Code.",
          "Type these two lines exactly, with their mistakes: repeat 4 [ forwrd 50 right 90, then color gren.",
          "Press Run and read the error message. Which line does it name?",
          "Fix one mistake, then run again. Keep going until the square appears. There are three bugs.",
          "If you are stuck, ask the helper to explain the error. Then fix it yourself.",
          "Write a program with one hidden bug, and give it to a friend to fix.",
        ],
        fr: [
          "Ouvre l'Atelier dans cette application et choisis Code.",
          "Tape ces deux lignes exactement, avec leurs fautes : répète 4 [ avanse 50 droite 90, puis couleur ver.",
          "Appuie sur Exécuter et lis le message d'erreur. Quelle ligne donne-t-il ?",
          "Corrige une faute, puis exécute de nouveau. Continue jusqu'à ce que le carré apparaisse. Il y a trois bugs.",
          "Si tu es bloqué, demande à l'assistant d'expliquer l'erreur. Ensuite, corrige toi-même.",
          "Écris un programme avec un bug caché, et donne-le à un ami pour qu'il le corrige.",
        ],
      },
    },
    quiz: [
      {
        q: { en: "What is a bug?", fr: "Qu'est-ce qu'un bug ?" },
        options: { en: ["A computer virus", "A very fast program", "A mistake in a program"], fr: ["Un virus informatique", "Un programme très rapide", "Une faute dans un programme"] },
        answer: 2,
        why: { en: "A bug is a mistake that makes the program stop or give a wrong result.", fr: "Un bug est une faute qui arrête le programme ou donne un mauvais résultat." },
      },
      {
        q: { en: "Your program shows an error message. What do you do first?", fr: "Ton programme affiche un message d'erreur. Que fais-tu d'abord ?" },
        options: {
          en: ["Erase the whole program", "Read the message and look at the line it names", "Turn off the computer"],
          fr: ["Effacer tout le programme", "Lire le message et regarder la ligne qu'il donne", "Éteindre l'ordinateur"],
        },
        answer: 1,
        why: { en: "The message is a clue. It tells you where to look.", fr: "Le message est un indice. Il te dit où regarder." },
      },
      {
        q: { en: "Why change only one thing at a time?", fr: "Pourquoi changer une seule chose à la fois ?" },
        options: {
          en: ["So you know which change fixed the bug", "Because the computer is slow", "Because the keyboard gets tired"],
          fr: ["Pour savoir quel changement a corrigé le bug", "Parce que l'ordinateur est lent", "Parce que le clavier se fatigue"],
        },
        answer: 0,
        why: { en: "With one change at a time, you can see what each change does.", fr: "Avec un seul changement à la fois, tu vois ce que fait chaque changement." },
      },
    ],
  },
];
