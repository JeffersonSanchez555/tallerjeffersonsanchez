//crear la funcion sin parametros y sin retorno
function calculartabla(){

    let valor = parseInt(prompt("Ingresar la tabla de multiplicar"));
    for(let f=1; f<=10;f++)
    {
        let tabla = f*valor;
        document.write(f+ "*"+ valor+ " = "+ tabla + '<br>');

    }



}
function rangonumros(ini,fin)
{
    for(let f=inicio;f<=fin;f++)
    {
        document.write(f+ ' ');
    }
}
calculartabla();
let inicio = parseInt(prompt("Ingresar el valor inicial"));
let final = parseInt(prompt("Ingresar el valor final"));
//funcion de numero menor
function calcularmenor(n1,n2,n3)
{
    if(n1 < n2 && n1 < n3)
    {
        console.log("el menor de los 3 numerots es: "+n1);
    }else if(n2<=n3 & n2<=n1){
        console.log("El menor de los 3 numeros es: "+n2);
    }
    else{
        console.log("el menor de los 3 numeros es: "+n3);
    }
}
let numero1 = parseInt(prompt("Ingresar el numero 1"));
let numero2 = parseInt(prompt("Ingresar el numero 2"));
let numero3 = parseInt(prompt("Ingresar el numero 3"));

rangonumros(inicio,final);
calcularmenor(numero1,numero2,numero3);