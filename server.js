const http = require("http");

// Création d'un serveur HTTP
const server = http.createServer((req, res) => {
  // Écriture de l'en-tête de réponse HTTP
  // 200 = statut OK, "Content-Type" = type du contenu envoyé 
  res.writeHead(200, { "Content-Type": "text/html" });

  // Envoi de la réponse au client (navigateur)
  res.end("<h1>Hello Node !!!!</h1>\n");
});

// Le serveur écoute sur le port 3000
server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});