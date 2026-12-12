
 // Declaration de nos variables
const form1 = document.querySelector(".form1");
const bouton1 = document.querySelector("#bouton1");

function verificationChampDeSaisir(champ) {
   // On regarde si le champ a un message d'erreur deja present 
  let erreur = champ.nextElementSibling;
  // Si le message d'erreur n'existe pas ou n'est pas un message d'erreur, on le met à null
  if (!erreur || !erreur.classList.contains("message-erreur")) {
    erreur = null;
  }
  // On verifie si le champ est vide ou non
  const champVide = champ.value.trim() === "";
  // On ajoute ou on retire la classe "champ-invalide" selon si le champ est vide ou non
  champ.classList.toggle("champ-invalide", champVide);
 
  // On affiche le message d'erreur si le champ est vide, sinon on le retire
  if (champVide) {
    // Si le message d'erreur n'existe pas, on le crée et on l'ajoute après le champ
    if (!erreur) {
      // On crée un élément span pour le message d'erreur
      erreur = document.createElement("span");
      // On lui ajoute la classe "message-erreur"
      erreur.classList.add("message-erreur");
      // On l'ajoute après le champ
      champ.after(erreur);
    }
    // On met le texte du message d'erreur
    erreur.textContent = "Ce champ est obligatoire";

    // On met le focus sur le champ vide
    champ.focus();
  } else if (erreur) {
    // Si le champ n'est pas vide et qu'il y a un message d'erreur, on le retire
    erreur.textContent = "";
  }
  // On retourne true si le champ est valide (non vide), false sinon
  return !champVide;
}
// On ajoute un écouteur d'événement sur le bouton pour vérifier les champs du formulaire
bouton1.addEventListener("click", () => {
  // On récupère tous les champs à vérifier (input et select) dans le formulaire
  const champsAverifier = document.querySelectorAll(
    '.form1 input:not([type="radio"]), .form1 select , .form1 input[type="radio"]:checked'
  );
     // On initialise une variable pour savoir si le formulaire est valide ou non
  let formulaireValide = true;
  // On parcourt tous les champs à vérifier et on appelle la fonction de vérification pour chacun d'eux
  champsAverifier.forEach((champ) => {
    // On appelle la fonction de vérification et on met à jour la variable formulaireValide si un champ est invalide
    if (!verificationChampDeSaisir(champ)) {
      // Si un champ est invalide, on met formulaireValide à false
      formulaireValide = false;
    }
  });
   // Si le formulaire n'est pas valide, on ne fait rien et on retourne
  if (!formulaireValide) {
    return;
  }
  // Si le formulaire est valide, on peut récupérer les données du formulaire et les afficher dans la console
  const donnees = Object.fromEntries(new FormData(form1));
  console.log(donnees);
});

