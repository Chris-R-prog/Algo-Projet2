// TP
const prompt = require("prompt-sync")();

let score = 0

const quiz = [{
  question: "Question 1 : Quelle est la particularité de la Mort ?",
  answer: [
    "Réponse 1 : C'est une très belle femme qui apaise les mortels avant de les emporter.",
    "Réponse 2 : C'est un enfant qui tue tout ce qu'il touche.",
    "Réponse 3 : C'est un squelette qui aime les chats.",
    "Réponse 4 : C'est un monde magique, la mort n'existe pas.",
  ],
  goodChoice : 3,
  goodAnswer:
    "Réponse 3 : La MORT parle en majuscules et c'est un homme même s'il a la forme d'un squelette. Il adore évidemment les chats et adopte même un enfant qui devient son apprenti. Une souris l'assiste aussi: la Mort aux Rats.",
},

{
  question: "Question 2 : Quelle est la particularité de ce monde ?",
  answer: [
    "Réponse 1 : Il est dirigé par un dictateur bienveillant.",
    "Réponse 2 : La planète est plate posée sur 4 éléphants.",
    "Réponse 3 : C'est un désert.",
    "Réponse 4 : Seuls les magiciens peuvent y vivre.",
  ],
  goodChoice : 2,
  goodAnswer:
    "Réponse 2 : Et oui c'est un monde circulaire porté par quatre éléphants eux-mêmes posés sur le dos de la grande tortue A'Tuin.",
},

{
  question:
    "Question 3 : Qu'est ce qui distingue les magiciens des autres êtres humains ?",
  answer: [
    "Réponse 1 : Ils ressemblent à des elfes et vivent très vieux.",
    "Réponse 2 : Ils voient la huitième couleur l'octarine.",
    "Réponse 3 : Ils effectuent tous les jours un travail arrassant pour permettre au Disque-Monde de prospérer.",
    "Réponse 4 : Ils se sont rebellés contre le Patricien le dictateur de la ville d'Ankh-Morpork.",
  ],
  goodChoice : 2,
  goodAnswer:
    "Réponse 2 : L'octarine est la huitième couleur du spectre solaire, seuls les magiciens sont capables de la percevoir. Pour le reste ils ressemblent plutôt à une bande d'universitaires pantouflards qui ne pensent qu'à leur prochain repas.",
},

{
  question:
    "Question 4 : Bien que Rincevent ne soit pas capable de lancer le moindre sort, pourquoi est-il malgré tout un Mage ?",
  answer: [
    "Réponse 1 : Il s'est formé au maniement des armes et a exigé le titre.",
    "Réponse 2 : Il possède un don pour les langues.",
    "Réponse 3 : Il n'est pas Mage.",
    "Réponse 4 : A la suite d'un pari perdu il est devenu le réceptacle de l'un des 8 sortilèges majeurs.",
  ],
  goodChoice : 2,
  goodAnswer:
    "Réponse 4 : Il a effectivement perdu un pari quand il était étudiant. Il a consulté l'In-Octavo, le grimoire du Créateur du Disque-monde. L'un des huit sortilèges majeurs s'est alors échappé et s'est caché dans sa tête. Il fait semble-t-il fuir tous les autres sorts.",
},

{
  question:
    "Question 5 : Quelle est la particularité unique du Caporal Carotte ?",
  answer: [
    "Réponse 1 : Il fait partie de la tribut des nains même s'il fait quasiment 2 mètres de haut.",
    "Réponse 2 : Il fait partie du Guet des Orfèvres, la police d'élite d'Ankh-Morpork.",
    "Réponse 3 : Il n'a aucune particularité.",
    "Réponse 4 : Cest un Loup-Garou.",
  ],
  goodChoice : 1,
  goodAnswer:
    "Réponse 1 : Carotte Fondeurenfersson de son nom complet a été adopté par une famille de nains des montagnes du Bélier. Sa taille est la seule particularité qui le distingue du reste de son clan, il en a toute la personnalité. Sa fiancée Angua est une louve-garou.",
}

]

function validate(){
      while (QAnswer !== 1 && QAnswer !== 2 && QAnswer !== 3 && QAnswer !== 4) {
      console.log(" ");
      console.log("*************************************************");
      console.log("Veuillez saisir un chiffre valide entre 1 et 4 :)");
      console.log("*************************************************");
      QAnswer = parseFloat(prompt("Saisissez le numéro de votre réponse : "));
      console.log(" ");
  }
}

function displayAnswer(goodChoice, goodAnswer){
if (QAnswer === goodChoice) {
    console.log(" ")
    console.log("Bravo vous avez trouvé la bonne réponse.")
    console.log(goodAnswer);
    console.log(" ")
    score++;
    console.log(`Score : ${score} /5`);
    console.log(" ")
    console.log("**************************************************************");
  } else {
    console.log(" ")
    console.log("C'est faux mais quelle chance il vous reste tout un univers à découvrir.");
    console.log(goodAnswer);
    console.log(" ")
    console.log(`Score : ${score} /5`);
    console.log(" ")
    console.log("**************************************************************");
  }
}

console.log(
  "Terry Pratchett est l'un des auteurs les plus prolifique de la Fantasy avec une série de livres qui se déroulent dans un monde burlesque où la magie existe."
);
console.log(" ")
console.log("voici un quiz de 5 questions pour tester vos connaîssances ou vous faire découvrir son univers");
console.log(" ")
console.log("Pour chaque question, il y a 4 alternatives dont une seule est juste.");
console.log(" ")

let deb = ""
while (deb !== "o") {
  deb = prompt("Saisissez 'o' quand vous voulez commencer : ")
  deb = deb.toLowerCase()
  console.log(" ")
}

let QAnswer = 0;

for(let i = 0 ; i < quiz.length ; i++){

  console.log(quiz[i].question);
  console.log(" ");
  for (let j = 0; j < quiz[i].answer.length; j++) {
    console.log(quiz[i].answer[j])
  }
    
  console.log(" ")

  QAnswer = parseFloat(prompt("Saisissez le numéro de votre réponse : "));

  validate()

  displayAnswer(quiz[i].goodChoice, quiz[i].goodAnswer)

}

console.log("BRAVO ET MERCI D'AVOIR JOUÉ !!!");
console.log("LE JEU EST FINI !");
