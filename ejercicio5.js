let canti = parseInt(prompt("¿Cuantos productos deea registrar"));
//contador
let total = 0;

for (let i = 1;i<=canti;i++)
    {
        let nombrep = prompt("Ingresar el nombre del producto: "+i);
        let precio = parseFloat(prompt("Ingresar el precio del producto"));
        let cantip = parseInt(prompt("Ingresar cantidad"));
        let subt = preciop * cantip;
        //acumulador para las compras de cada producto

        total = total+subt;

        console.log("Producto: "+nombrep);
        console.log("Subtotal: "+subt);
 }
document.write("Total de la compra es: "+total);

   