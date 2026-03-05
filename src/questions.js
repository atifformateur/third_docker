export const QUESTIONS = [
  {
    id: 1,
    question: "À quoi sert principalement Docker dans un projet ?",
    choices: [
      "À rendre le code plus rapide",
      "À standardiser l'environnement d'exécution",
      "À remplacer complètement Git",
    ],
    answerIndex: 1,
    explanation:
      "Docker permet de packager l'application et son environnement (dépendances, système minimal) pour que tout le monde exécute la même chose.",
  },
  {
    id: 2,
    question: "Quelle commande crée et démarre un conteneur ?",
    choices: ["docker build", "docker image ls", "docker run"],
    answerIndex: 2,
    explanation:
      "docker run crée un nouveau conteneur à partir d'une image et le démarre.",
  },
  {
    id: 3,
    question: "Que représente une image Docker ?",
    choices: [
      "Un programme en cours d'exécution",
      "Un modèle figé à partir duquel on crée des conteneurs",
      "Un fichier de configuration réseau",
    ],
    answerIndex: 1,
    explanation:
      "Une image est comme un modèle (ou une classe en POO), un conteneur est une instance de cette image.",
  },
  {
    id: 4,
    question: "Quel fichier décrit comment construire une image ?",
    choices: ["docker-compose.yml", "Dockerfile", ".dockerignore"],
    answerIndex: 1,
    explanation:
      "Le Dockerfile contient les instructions pour construire une image (FROM, COPY, RUN, etc.).",
  },
];

