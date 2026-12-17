
 // Declaration de nos variables
const form1 = document.querySelector(".form1");
const bouton1 = document.querySelector("#bouton1");
const bouton2 = document.getElementById("bouton2");
const form2 = document.querySelector(".grades-form");
const notes = document.querySelectorAll(".noteE");
const coefficients = document.querySelectorAll(".coefE");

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

// On ajoute un écouteur d'événement sur le bouton pour réinitialiser le formulaire et les messages d'erreur
bouton2.addEventListener("click", () => {
 // On recupère tous les champs du formulaire
const champs = form2.querySelectorAll("input, select");
  // On réinitialise un variable pour savoir si le formulaire est valide ou non
  let formulairevalide = true;

  // On parcourt tous les champs et on retire la classe "champ-invalide" et le message d'erreur si il existe
  champs.forEach(champ =>  { 
    if(!verificationChampDeSaisir(champ)) {
      // Si un champ est invalide, on met formulaireValide à false
      formulairevalide = false;
    }
  })
  // Si le formulaire n'est pas valide, on ne fait rien et on retourne
  if (!formulairevalide) {
    return;
  }
  
  // et on récupère les données du formulaire et on les affiche dans la console
 const data1 = Object.fromEntries(new FormData(form2));
 console.log(data1);
});

// Affiche les consignes dans chaque champ de note lorsqu'il reçoit le focus
notes.forEach((note) => {
  note.addEventListener("focus", () => {
    note.placeholder = "Saisir une note de 0 à 20";
  });

  note.addEventListener("blur", () => {
    note.placeholder = "Note élève";
  });
});

// Maintient les notes dans l'intervalle de 0 à 20
notes.forEach((note) => {
  note.addEventListener("input", () => {
    if (note.value === "") return;

    const nombre = parseFloat(note.value);
    if (nombre > 20) note.value = "20";
    if (nombre < 0) note.value = "0";
  });
});

coefficients.forEach((coefficient) => {
  coefficient.addEventListener("input", () => {
    if (coefficient.value === "") return;

    const nombre = parseFloat(coefficient.value);
    if (nombre > 10) coefficient.value = "10";
    if (nombre < 0) coefficient.value = "0";
  });
});

// Calcule le produit note × coefficient et l'affiche dans la cellule Total de la même ligne.
document.querySelectorAll(".totalColonne").forEach((celluleTotal) => {
  // La cellule Total et les champs Note/Coefficient sont dans la même ligne du tableau.
  const ligne = celluleTotal.closest("tr");

  if (!ligne) {
    console.error("La cellule Total doit se trouver dans une ligne de tableau (<tr>).");
    return;
  }

  const note = ligne.querySelector(".noteE");
  const coefficient = ligne.querySelector(".coefE");

  if (!note || !coefficient) {
    console.error("Cette ligne doit contenir un champ Note et un champ Coefficient.");
    return;
  }

  // Colore la note et son Total selon le seuil de réussite de 10/20.
  function mettreAJourCouleurs() {
    if (note.value === "") {
      note.classList.remove("noteInferieurA10", "noteSuperieurOuEgalA10");
      celluleTotal.classList.remove("noteInferieurA10", "noteSuperieurOuEgalA10");
      return;
    }

    const noteInferieureA10 = Number(note.value) < 10;

    note.classList.toggle("noteInferieurA10", noteInferieureA10);
    note.classList.toggle("noteSuperieurOuEgalA10", !noteInferieureA10);
    celluleTotal.classList.toggle("noteInferieurA10", noteInferieureA10);
    celluleTotal.classList.toggle("noteSuperieurOuEgalA10", !noteInferieureA10);
  }

  // Laisse la cellule vide tant que la note ou le coefficient n'est pas renseigné.
  function calculerTotal() {
    mettreAJourCouleurs();

    if (note.value === "" || coefficient.value === "") {
      celluleTotal.textContent = "";
      return;
    }

    celluleTotal.textContent = String(Number(note.value) * Number(coefficient.value));
  }

  // Recalcule le total à chaque modification de la note ou du coefficient.
  note.addEventListener("input", calculerTotal);
  coefficient.addEventListener("input", calculerTotal);

  // Calcule aussi le total dès le chargement si les champs sont déjà remplis.
  calculerTotal();
});

