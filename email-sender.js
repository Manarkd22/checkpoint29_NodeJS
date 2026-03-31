const nodemailer = require("nodemailer");

//fonction asynchrone pour envoyer l'email
async function sendEmail() {
  // Création d'un compte test sur Ethereal Email (service de test d'emails)
  let testAccount = await nodemailer.createTestAccount();

  // Création d'un transporteur SMTP qui permet d'envoyer des emails
  let transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email", // serveur SMTP de test
    port: 587,                   // port utilisé pour la connexion
    auth: {
      user: testAccount.user,    // nom d'utilisateur du compte de test
      pass: testAccount.pass,    // mot de passe du compte de test
    },
  });

  // Envoi de l'email avec les informations suivantes
  let info = await transporter.sendMail({
    from: '"Node.js Test" <test@example.com>', // expéditeur
    to: "manarkd22@gmail.com",                // destinataire
    subject: "Hello ✔",                        // objet de l'email
    text: "Hello world?",                      // texte brut du message
    html: "<b>Hello world?</b>",              // version HTML du message
  });

  // Affiche l'ID du message envoyé dans  console
  console.log("Message envoyé: %s", info.messageId);
  
  // Affiche l'URL de prévisualisation de l'email (spécial Ethereal Email)
  console.log("Aperçu URL: %s", nodemailer.getTestMessageUrl(info));
}

// Appel de la fonction sendEmail et capture des erreurs éventuelles
sendEmail().catch(console.error);