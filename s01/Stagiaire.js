/* export const CENTRE = "CFPM"; */
const CENTRE = "CFPM";
export let ville = "casablanca";
class Stagiaire{
    constructor(nom, age){
        this.nom = nom;
        this.age = age;
    }
    sayHi(){
        return `hi ${this.nom} age ${this.age}`;
    }
}

export default Stagiaire;
export {CENTRE}; 




