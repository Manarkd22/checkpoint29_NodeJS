const fs = require("fs");

// Créer le fichier welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node", "utf8");
console.log("welcome.txt a été créé !");

// Lire le fichier et afficher le contenu
const data = fs.readFileSync("welcome.txt", "utf8");
console.log("Contenu du fichier :", data);