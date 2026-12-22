/* import Stagiaire from './Stagiaire.js' */
import Responsable from './Responsable.js';
/* import { CENTRE }  from './Stagiaire.js';
import { ville }  from './Stagiaire.js'; */
/* import Stagiaire from './Stagiaire.js'
import { CENTRE, ville } from './Stagiaire.js'; */

import Stagiaire, {CENTRE, ville as city} from './Stagiaire.js';

let chily = new Stagiaire("chily", 57);
let agnau = new Stagiaire("agnau", 15);

let benkamel = new Responsable("benkamel",25,"dev202");

console.log(chily.sayHi());
console.log(agnau.sayHi());
console.log(benkamel.sayHi());
console.log(CENTRE);
console.log(city);



/* email(agnau.sayHi());
apiWhatsapp(agnau.sayHi()); */

let age = 15;

/* if(age >= 18){
    console.log('ok');
}else{
    console.log('ko');
} */

let resultat = age >= 18 ? 'ok' : 'ko';
console.log(resultat);

let prof = "nadir";

/* console.log(Prof); */



