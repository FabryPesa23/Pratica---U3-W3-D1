// 1) Quali sono i tipi primitivi principali in TypeScript?
// I principali tipi primitivi in TS sono string, number, boolean, undefined, null ed any.

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let myName: string = "Fabrizio";
let myAge: number = 34;
let ifStudyTs: boolean = true;

// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => {  return "Ciao " + name }
const greet = (name: string) => {
  return "Ciao " + name;
};

// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => {  return a + b }
const sum = (a: number, b: number): number => {
  return a + b;
};

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const calcolaPrezzo = (prezzo: number): number => {
    const iva = 0.22;
    return prezzo * (1 + iva) 
}
const totale = calcolaPrezzo(100);
console.log("Il prezzo ivato è: " + totale);

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const lunghezzaTot = (stringa1: string, stringa2: string): number =>{
    const concatena = stringa1 + stringa2;
    return concatena.length;
}
const risultato = lunghezzaTot("Ciao", "Fabry");
console.log(risultato);

// 7) Cos'è un Type Union e come si scrive?
// è un strumento di TS che permette di dire al compilatore che una variabile o un parametro può accettare più di un tipo specifico
let codId: string | number;
codId = "123";
codId = 123;

// 8) Crea una variabile che possa contenere un numero, null o undefined.
let punteggio: number | null | undefined;
punteggio = 23;
punteggio = null;
punteggio = undefined;

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
type GiornoSettimana = 
  | "Lunedì" 
  | "Martedì" 
  | "Mercoledì" 
  | "Giovedì" 
  | "Venerdì" 
  | "Sabato" 
  | "Domenica";

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]

const numbers: number[] = [1, 2, 3];
// const numbers: Array<number> = [1, 2, 3];

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const mioArray: [string, string, string, number, number] = ["Uno", "Due", "Tre", 4, 5];

// 12) Qual è la differenza tra type e interface?
// La differenza sta che le interface sono pensate principalemente per descrivere la struttura degli oggetti e delle classi in cui possiamo proprietà in seguito, le type invece non servono solo per gli oggetti ma per qualsiasi tipo che una volta definiti però non possono essere modificati in seguito.

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".
interface User {
  firstname: string;
  lastname: string;
  age: number;
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.
interface Utente {
  email: string;    
  telefono?: string;  
}
const utenteCompleto: Utente = {
  email: "mario.rossi@esempio.it",
  telefono: "3331234567"
};
const utenteEssenziale: Utente = {
  email: "luca.bianchi@esempio.it"
};


// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
interface Studente {
  nome: string;
  voto: number;
}
const classe: Studente[] = [
  { nome: "Fabry", voto: 28 },
  { nome: "Sara",  voto: 30 },
  { nome: "Luca",  voto: 24 }
];

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
interface Veicolo {
  marca: string;
  anno: number;
}
interface Auto extends Veicolo {
  modello: string;
  numeroPorte: number;
  alimentazione: "Benzina" | "Diesel" | "Elettrica"; 
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.
const miaAuto: Auto = {
  marca: "Jeep",    
  anno: 2018,         
  modello: "Renegade",   
  numeroPorte: 5,    
  alimentazione: "Diesel"
};
// 18) Cosa sono i Generics in TypeScript?
// I generics sono uno strumento che permetti di creare componenti(funzioni, interfacce o classi) riutilizzabili, che funzionano con diversi tipi di dati senza perdere la sicurezza del controllo dei tipi. Invece di fissare un tipo specifico, si usa una variabile di tipo indicata solitamente con <T> che viene definita nel momento in cui si usa effettivamente quella funzione o classe.

// 19) È possibile avere più tipi generici in un'interfaccia?
// Si è possibile separandoli con una virgola all'interno delle parentesi angolari < >.

// 20) Crea un'interfaccia generica per una risposta API.
interface ApiResponse<T> {
  status: "success" | "error";
  data: T;
  message?: string; 
  statusCode: number;
}
