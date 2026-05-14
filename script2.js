const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const btnAjout = document.getElementById("btn-ajout");
// Correction de getElementsByTagName : on cible directement l'élément par son ID
const liste = document.getElementById("contact-list");
const id = document.getElementById("id");

let tabcontact = [];

// Variables pour la navigation ligne par ligne
const precedent = document.getElementById('precedent'); // Correction de l'orthographe 'precedant'
const suivant = document.getElementById('suivant');
let indexDepart = 0;
const MAX_AFFICHAGE = 5;

// Validation des champs
tel.addEventListener("blur", () => verifTel());
tel.addEventListener("keyup", () => verifTel());

nom.addEventListener("keyup", (e) => {
    // Regex pour vérifier si le caractère saisi est une lettre
    if (/^[a-zA-ZÀ-ÿ\s]$/.test(e.key)) {
        nom.style.borderColor = "gray"; // Correction de bordercolor en borderColor
    } else if (e.key !== "Backspace" && e.key !== "Delete") {
        nom.style.borderColor = "red";
    }
});

function verifTel() {
    // Validation d'un numéro à 9 chiffres
    if (isNaN(tel.value) || tel.value.trim().length !== 9) {
        tel.style.borderColor = "red";
        return false;
    } else {
        tel.style.borderColor = "green";
        return true;
    }
}

// Soumission du formulaire
btnAjout.onclick = function () {
    if (prenom.value.trim() === "" || nom.value.trim() === "" || tel.value.trim() === "") {
        alert('Tous les champs sont obligatoires');
        return;
    }

    if (!verifTel()) {
        alert('Le numéro de téléphone doit contenir exactement 9 chiffres');
        return;
    }

    let c = {
        prenom: prenom.value.trim(),
        nom: nom.value.trim(),
        tel: tel.value.trim(),
    };
    
    if (id.value === "") {
        // Mode Ajout
        tabcontact.push(c);
        // Si on dépasse 5 contacts, on ajuste l'index pour afficher le dernier élément
        if (tabcontact.length > MAX_AFFICHAGE) {
            indexDepart = tabcontact.length - MAX_AFFICHAGE;
        }
    } else {
        // Mode Modification
        tabcontact[id.value] = c;
        id.value = "";
        btnAjout.innerText = "Ajouter";
    }

    lister();
                   
    // Réinitialisation des champs
    prenom.value = "";
    nom.value = "";
    tel.value = "";
    tel.style.borderColor = "gray";
    nom.style.borderColor = "gray";
};

function supprimer(indice) {
    if (confirm("Voulez-vous supprimer ce contact ?")) {
        tabcontact.splice(indice, 1);
        
        // Ajuster l'index si on supprime un élément et que la liste se raccourcit
        if (indexDepart > 0 && indexDepart + MAX_AFFICHAGE > tabcontact.length) {
            indexDepart = Math.max(0, tabcontact.length - MAX_AFFICHAGE);
        }
        
        lister();
    }
}

function lister() {
    liste.innerHTML = "";
    
    if (tabcontact.length === 0) {
        liste.innerHTML = `<tr><td colspan="5" class="text-center">Aucun contact trouvé</td></tr>`;
        gestionBoutonsPagination();
        return;
    }

    // Extraction des 5 contacts à afficher selon l'index de départ
    const contactsAffiches = tabcontact.slice(indexDepart, indexDepart + MAX_AFFICHAGE);

    contactsAffiches.forEach((element, index) => {
        // Calcul de l'index réel dans le tableau global
        const indexReel = indexDepart + index;
        
        liste.innerHTML += `
            <tr>
                <td>${indexReel + 1}</td>
                <td>${element.prenom}</td>
                <td>${element.nom}</td>
                <td>${element.tel}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning" onclick="modifier(${indexReel})">✏</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="supprimer(${indexReel})">❌</button>
                </td>
            </tr>`;
    });

    gestionBoutonsPagination();
}

function modifier(indice) {
    prenom.value = tabcontact[indice].prenom;
    nom.value = tabcontact[indice].nom;
    tel.value = tabcontact[indice].tel;
    id.value = indice;
    btnAjout.innerText = "Modifier";
    window.scrollTo(0, 0); // Remonte la page vers le formulaire
}

// Gestion de la recherche en temps réel
document.getElementById('search').addEventListener('keyup', function(e) {
    const valeur = e.target.value.toLowerCase();
    const lignes = liste.getElementsByTagName('tr');

    Array.from(lignes).forEach(ligne => {
        const texte = ligne.textContent.toLowerCase();
        if(texte.includes(valeur)) {
            ligne.style.display = "";
        } else {
            ligne.style.display = "none";
        }
    });
});

// Gestion des états des boutons de navigation
function gestionBoutonsPagination() {
    // Désactivé si on est tout en haut de la liste
    precedent.disabled = (indexDepart === 0);
    
    // Désactivé si la fin de la liste est visible à l'écran
    suivant.disabled = (indexDepart + MAX_AFFICHAGE >= tabcontact.length);
}

// Événement bouton Précédent (monte d'une ligne)
precedent.addEventListener("click", () => {
    if (indexDepart > 0) {
        indexDepart--;
        lister();
    }
});

// Événement bouton Suivant (descend d'une ligne)
suivant.addEventListener("click", () => {
    if (indexDepart + MAX_AFFICHAGE < tabcontact.length) {
        indexDepart++;
        lister();
    }
});

// Premier affichage au chargement de la page
lister();

