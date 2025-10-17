 const prompt = require("prompt-sync")();
 let tab = []

//  ___________________________les fonctions_______________

function addition(a, b) {
    return a + b;
}

function division(a, b) {
    if (b === 0) {
        return "Division par zéro impossible";
    }
    return a / b;
}

function multiplication(a, b) {
    return a * b;
}

function soustraction(a, b) {
    return a - b;
}

function puissance(a, b) {
    return Math.pow(a, b);
}

function racineCarre(a) {
    if (a < 0) {
        return "Impossible de calculer la racine carrée d'un nombre négatif";
    }
    return `La racine carrée de ${a} = ${Math.sqrt(a)}`;
}

function factorielle(n) {
    if (n < 0) {
        return "Impossible de calculer la factorielle d'un nombre négatif";
    }
    let facto = 1;
    for (let i = 2; i <= n; i++) {
        facto *= i;
        
    }
    return `La factorielle de ${n} = ${facto}`;
    
}
function historisique(a , b){
    console.log("=====");
    if (tab.length==0){

    }
   console.log("=====");
    
}



// ___________________les conditions___________________

console.log("Calculatrice");
console.log("1. Addition");
console.log("2. Division");
console.log("3. Multiplication");
console.log("4. Soustraction");
console.log("5. Puissance");
console.log("6. Racine carrée");
console.log("7. Factorielle");

const operateur = prompt("Entrez le numéro de l'opération (1-7) : ");

const nombre1 = parseFloat(prompt("Entrez le premier nombre : "));

if (isNaN(nombre1)) {
    console.log("Veuillez entrer un nombre valide");
    
}

let resultat;

if (operateur === "6" || operateur === "7") {
    // Opérations à un seul nombre
    switch (operateur) {
        case "6":
            resultat = racineCarre(nombre1);
            break;
        case "7":
            resultat = factorielle(nombre1);
            break;
        default:
            resultat = "Opération invalide";
    }
} else {
    // Opérations à deux nombres
    const nombre2 = parseFloat(prompt("Entrez le deuxième nombre : "));
    
    if (isNaN(nombre2)) {
        console.log("Veuillez entrer un nombre valide");
   
    }

    switch (operateur) {
        case "1":
            resultat = addition(nombre1, nombre2);
            tab.push(`${nombre1} + ${nombre2} = ${resultat}`)
            break;
        case "2":
            resultat = division(nombre1, nombre2);
            break;
        case "3":
            resultat = multiplication(nombre1, nombre2);
            break;
        case "4":
            resultat = soustraction(nombre1, nombre2);
            break;
        case "5":
            resultat = puissance(nombre1, nombre2);
            break;
        default:
            resultat = "Opération invalide";
    }
}

console.log("Résultat :", resultat);








 


       
    



