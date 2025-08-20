
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


console.log (numeroSecreto);

function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
    return;

}

function verificarIntento () {
    let numeroDeUsuario = parseInt (document.getElementById ("valorUsuario").value);
    console.log (intentos);
   // console.log (typeof (numeroDeUsuario));
    //console.log (numeroDeUsuario);
    //console.log (typeof(numeroSecreto));
    //console.log (numeroSecreto);
    //console.log (numeroDeUsuario === numeroSecreto);
    
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento ("p", `Acertaste el numero en ${intentos} ${(intentos ===1) ? "vez" : "veces"}`);
        document.getElementById ("reiniciar").removeAttribute("disabled");
    } else{
        // el usuario no acerto.
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento ("p","el numero secreto es menor");
         }else {
            asignarTextoElemento ("p"," el numero secreto es mayor");
         }
         intentos++;
         limpiarCaja();
    }

    return;
}

function limpiarCaja (){
    document.querySelector("#valorUsuario").value = "";
    
}

  function generarNumeroSecreto() {
      let numeroGenerado = Math.floor(Math.random()* numeroMaximo)+1;

      console.log(numeroGenerado);
      console.log(listaNumerosSorteados);
      // si ya sorteamos todos los numeros?

        if (listaNumerosSorteados.length == numeroMaximo){
            asignarTextoElemento ("p", "ya se sortearon todos los numeros posibles");
        }else {
          // si el numero generado esta incluido en la lista

          if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto ();
          }else {
            listaNumerosSorteados.push (numeroGenerado);
            return numeroGenerado;
          }
    } 
  }    
function condicionesIniciales(){
    asignarTextoElemento ("h1","juego del numero secreto !!!"); 
    asignarTextoElemento ("p",`indica un numero del 1 a ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto ();
    intentos = 1;
}


function reiniciarJuego() {
    //limpar la caja
    limpiarCaja ();
    //indicar intervalos de numeros
    condicionesIniciales();
    // generar el numero aleatorio
    //deshabilitar el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");
    //inicializar el numero de intentos
   
}
condicionesIniciales ();


/*
  let listagenerica = [];

  let lenguajesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

    lenguajesDeProgramacion.push ("java", "ruby", "golang");

    function mostrarLenguajesSeparado () {
      for (let i = lenguajesDeProgramacion.length -1 ; i>=0; i--){
        console.log (lenguajesDeProgramacion[i]);

      }
      
    }

    mostrarLenguajesSeparado();
*/

/*

  function calcularMedia (lista){
    let suma = 0;
    for (let i = 0; i<lista.length; i++){

    suma += lista[i];
  }
  return suma / lista.length;
  }
  let numeros = [10,20,30,40,50];
  let media = calcularMedia(numeros);
  console.log ("media:", media);
*/
/*

function encontrarMayorMenor (lista){
  let mayor = lista [0];
  let menor = lista [0];


   for (let i = 0; i<lista.length; i++){

      if (lista[i] > mayor){
        mayor = lista[i];
      }
      if (lista [i] < menor){
        menor = lista[i];
      }
   }
   
   console.log ("mayor:", mayor);
   console.log ("menor:", menor);
}

let numeros =[15,8,25,-5,12,18,323,1,23];
encontrarMayorMenor (numeros);
*/
 /*
function sumaElementos (lista){
 let suma = 0;

 for(let i = 0; i<lista.length; i++){
  suma += lista[i];
  }
  return suma;
}
let numero = [15,8,25,5,12];
let suma = sumaElementos (numero);
console.log ("suma:", suma);
*/
/*
function encontrarIndice (lista,elemento){

  for (let i=0; i<lista.length; i++){
    if (lista[i] === elemento ){
      return i;
    }
  }
return -1;

}
*/

/*
function nuevaLista (lista1,lista2){
  return lista1.map((num, index) => num + lista2[index]);
}

  const lista1 = [1,2,3];
  const lista2 = [4,5,6];

const resultador = nuevaLista (lista1, lista2);
console.log(resultador);

function cuadradoDeCadaNumero (lista){

  return lista.map (num => num ** 2);
}

const lista = [2,3,4];
const resultado =cuadradoDeCadaNumero(lista);
console.log (resultado);
*/
adsf
















  //function calcularIMC (altura,peso){
    //var imc = peso /(altura* altura);
  
  //console.log (`su indice de masa corporal es: ${imc}`);
  //return imc;

  //}
  //calcularIMC (1.70,71);
/*
  function calcularFactorial (numero){
    if (numero === 0 || numero ===1 ){
      return 1;
    }else{
      return numero * calcularFactorial(numero -1)

    }
  }
  // ejemplo con numero 5
  let numero = 10;
  let resultado = calcularFactorial (numero);
  console.log (`el factorial de ${numero} es ${resultado}`);
*/
/*
 function convertirDolares (dolares){
  const cotizacionDolar = 4.80;
  const reales = dolares * cotizacionDolar;
  return reales;
 }
 // ejemplo uso del programa

let valorEnDolar = 35;
let valorEnReales = convertirDolares(valorEnDolar);
console.log (`${valorEnDolar} dolares es R$ ${valorEnReales}`);
*/

/*
function areaCircular (radio){

var pi = 3.14;
var area = pi * radio * radio ;
var perimetro = 2 * pi * radio;

console.log ("area:" + area );
console.log ("perimetro:" + perimetro);
}

//ejemplo de uso 
let radio = 4;
areaCircular (radio);
*/
/*
function tablaMultiplicar (numero,limite){

  let  i=1; // el contador comienza en 1

  while (i<=limite) {
    let resultado = numero * i;
    console.log (numero + "x" + i + "="+ resultado);
    i= i +1 // aunmenta el contador
  }
}
// ejemplo de uso

tablaMultiplicar (6,10);


  function mostrarTablaDeMultiplicar (numero){

    for (var i=1; i<=10;i++){
    var resultado2 = numero * i;
    console.log (numero + "x"+ i + "=" + resultado2);
    }
  }
// ejemplo de uso

let numero =4;
mostrarTablaDeMultiplicar (numero);

*/

/*
    function areaPerimetro (altura,anchura){

      var area = altura * anchura;
      var perimetro = 2 * (altura + anchura);

      console.log ("area:"+ area);
      console.log ("perimetro:" + perimetro);

    // ejemplo de uso 
    }
    let altura = 5;
    let anchura = 10;
    
    areaPerimetro(altura,anchura);
*/
    




//function mostraHola (){
//    console.log("hola mundo como vas, hay poco a poco");
//}
//mostraHola();

//function asignarNombre (nombre){
//    console.log (`hola ${nombre}`);
    
//}
//asignarNombre ("carolina");

//function carcularDoble (numero){
  //  return numero * 2
//}
//let resultadoDoble = carcularDoble(5)
//console.log (resultadoDoble);

//function promedioTresNumeros (a,b,c){
  //  return a + b + c / 3;
//}

//let promedio = promedioTresNumeros(7,2,10);
//console.log (promedio);

//function mayorDosNumeros (a,b){
  // return a>b ? a:b;
   
//}
// let numeroMayor = mayorDosNumeros (3,1);
// console.log (numeroMayor);

//function multiplicarSiMismo (numero){
  //  return numero * numero;
//}

//let multiplicar = multiplicarSiMismo (9);
// console.log (multiplicar);
