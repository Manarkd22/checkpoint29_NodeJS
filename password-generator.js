const generator = require("generate-password");

//fonction pour générer un mot de passe
function generatePassword() {
  //fonction generate() du module pour créer un mot de passe
  const password = generator.generate({
    length: 12,       // longueur du mot de passe (12 caractères)
    numbers: true,    // inclure des chiffres
    symbols: true,    // inclure des symboles spéciaux (!,@,#...)
    uppercase: true,  // inclure des lettres majuscules
    lowercase: true,  // inclure des lettres minuscules
    strict: true      // garantir que toutes les options sont respectées
  });

  // Affiche le mot de passe généré dans la console
  console.log("Mot de passe généré :", password);
}

// Appel de la fonction pour générer un mot de passe immédiatement
generatePassword();