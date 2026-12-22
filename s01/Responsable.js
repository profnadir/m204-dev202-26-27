import Stagiaire from "./Stagiaire.js";

export default class Responsable extends Stagiaire{
    constructor(nom, age, groupe){
        super(nom,age);
        this.groupe = groupe;
    }

    sayHi(){
        return `${super.sayHi()} groupe ${this.groupe}`;
        /* return `hi ${this.nom} age ${this.age} groupe ${this.groupe}`; */
    }
}

/* export default Responsable; */