function calcular(){

    let precio =
    Number(document.getElementById("precio").value);

    let descuento =
    Number(document.getElementById("descuento").value);

    let totalDescuento = precio * (descuento/100);

    let final = precio - totalDescuento;

    document.getElementById("resultado").innerHTML =
    "Precio Final: S/ " + final;
}