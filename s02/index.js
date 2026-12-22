/* const personne={
    nom:"fatihi",
    age:23,
    adresse:{rue:14,ville:"casa"}
} */

/* let nom = personne.nom;
let age = personne.age;
let rue = personne.adresse.rue;
let ville = personne.adresse.ville; */

/* let {nom, age, adresse : {rue}, adresse : {ville}} = personne

console.log(nom,age,rue,ville); */

/* function presentation({nom,age,adresse:{rue},adresse:{ville}}){
    console.log("salut ",nom,age,rue,ville)
} */

/* presentation("john",25,50,"casablanca") */

/* presentation(personne); */


const personnes = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Fatihi", age: 24, estMember: false },
    { nom: "Chakib", age: 45, estMember: true },
    { nom: "Mounir", age: 37, estMember: false },
];

let a = personnes.map(function(element){ return element.nom +":"+ (2026 - element.age)}) 

console.log(a);

let notes = [15,18,8,17];

/* let notesEFM = notes.map(function(element){return element*2}) */
/* let notesEFM = notes.map(element => element*2) */
/* let notesEFM = notes.map(e => e*2); */
let notesEFM = notes.map(n => n*2);
console.log(notesEFM);

let b = 5;
let c = "hi";
let d = true;

let e = function(a,b){
    return a+b;
};

let f = (a,b) => a+b; // arrow function

e(4,3)
f(4,3)

function sum(a,b){
    return a+b;
}
sum(4,3);



/* a = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Fatihi", age: 24, estMember: false },
    { nom: "Chakib", age: 45, estMember: true },
    { nom: "Mounir", age: 37, estMember: false },
] */

/* function test(element){
    return element;
}

console.log(test(true)); */

const input = [1, 2, 3, 4, 5]

console.log(input.map(i => i*i));


const personnes2 = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Fatihi", age: 24, estMember: false },
    { nom: "Chakib", age: 45, estMember: true },
    { nom: "Mounir", age: 37, estMember: false },
];

/* let membres = personnes2.filter(function(element){
    return element.estMember == true
}) */

let membres = personnes2.filter( p => p.estMember == true)

console.log(membres);

let membres35 = personnes2.filter(p => p.age >= 35);
console.log(membres35);



/* let membres = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Chakib", age: 45, estMember: true },
] */

const input2 = [1, -2, 3, 4, -5]
console.log(input2.filter(i => i>=0));


const personnes3 = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Fatihi", age: 24, estMember: false },
    { nom: "Chakib", age: 45, estMember: true },
    { nom: "Mounir", age: 37, estMember: false },
];

// les noms
console.log(personnes3.map(p => p.nom));
// les membres
console.log(personnes3.filter(p => p.estMember == true));
// les noms des membres

console.log(personnes3.filter(p => p.estMember == true ).map(p => p.nom));


const personnes4 = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Chakib", age: 55, estMember: true },
    { nom: "Fatihi", age: 24, estMember: false },
    { nom: "Chakib", age: 45, estMember: true },
    { nom: "Mounir", age: 37, estMember: false },
];

let names =[]
for(i=0; i<personnes4.length;i++){
    names[i] =personnes4[i].nom 
}

personnes4.map(p=> p.nom);


console.log(personnes4.find(p => p.nom == "Chakib")); // 55
console.log(personnes4.find(p => p.nom == "nadir")); // undefined


const clients = [
    { nom: "Rami", montant: 4500 },
    { nom: "Karimi", montant: 2300 },
    { nom: "Chaouki", montant: 5500 },
    { nom: "Ramoun", montant: 7700 },
];
let total = clients.reduce(function(reste,element ){
    return reste = reste + element.montant;
},0);
console.log(total);
//reste reste = 0 / reste = 4500 / reste = 6800 /reste = 12300 /reste=20000

const notes2 = [15,17,13,8,17,14];

let total2 = notes2.reduce(function(reste,element){
    return reste = reste + element
},0);

console.log(total2/notes2.length);






