const notes = [1,2,14,17,20,40,19]

console.log(...notes);


/* 1,2,14 */

console.log(Math.max(...notes));

const inputs = [1,2,3,4,5,6];

const [a,b,c,...rest] = inputs;

console.log(a,b,c,rest);

let e = 5;
let f = e;
/* e = 5 */
let tab1 = [12,13,15];
let tab2 = tab1;
/* tab2 ? meme reference  */
/* copier le tableau */
tab2 = [...tab1]

/* ------------------------------------- */

tab3 = [1,2,3];

tab3 = [...tab3,4]

tab3 = [1,2,3,4];

let tab4 = tab3.filter(t => t !== 2); // [2] ! [1,3,4]

console.log(tab4);

tab3 = [...tab3.filter(t => t !== 2)];



console.log(tab3); //pur


/* tab3.push(4);// l'objet n'est clair
tab3[1] = 5;
console.log(tab3); */


let inscriptions=[
    {id:10,nom:'Rami',filiere:'DEV',price:10000},
    {id:11,nom:'Kamali',filiere:'DEV',price:10000},
    {id:12,nom:'Fahmi',filiere:'ID',price:10000},
    {id:13,nom:'Chaouki',filiere:'ID',price:10000}
];

let inscription = {id:14, nom:'nadir',filiere:'DEWOWFS'}

// CRUD :
//Afficher R

// map filter redure find


//ajout C
inscriptions = [...inscriptions, inscription]
console.log(inscriptions);

//supprimer D

inscriptions = [...inscriptions.filter(i => i.id !== 12),{id:11,nom:'Kamali',filiere:'DEV',price:20000}]
console.log(inscriptions);

// modifier U

// modifier 
inscriptions = [...inscriptions.filter(i => i.id !== 11),]


personne={id:10,nom:'Rami'}

personne = {...personne,age:24,id:14}

console.log(personne);










