let livres=[
    {id :10,titre : 'POO',auteur :'RAMI',prix :300},
    {id :11,titre : 'JS ES6',auteur :'FAMI',prix :230},
    {id :12,titre : 'Algorithme',auteur :'KARIMI',prix :330},
    {id :13,titre : 'HTMH& CSS',auteur :'RAMI',prix :340}
]

console.log(livres);

let titres = livres.map(l=> l.titre)

console.log(titres);

let titresRami = livres.filter(l=> l.auteur == "RAMI").map(l=>l.titre);

console.log(titresRami);

let livre12 = livres.find(l => l.id==12);

console.log(livre12);

let total = livres.reduce((t,l) => t+=l.prix ,0);

console.log(total);

let mesLivres = [...livres]

console.log(mesLivres);

livres = [...livres,{id :14,titre : 'ReactJS',auteur :'NADIR',prix :99}]

console.log(livres);

livres = [...livres.filter(l => l.id !== 12)]

console.log(livres);

livres = [...livres.map(function(livre){
    if(livre.id == 13 ){
        return {...livre, prix:230,titre:'Laravel'}
    }
    return livre
})]

console.log(livres);

/* SSR : nextjs */




