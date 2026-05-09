function contar(){

    let lista =
    document.getElementById("lista").value;

    let numeros = lista.split(",");

    let contador = 0;

    for(let i=0; i<numeros.length; i++){

        if(Number(numeros[i]) % 2 == 0){
            contador++;
        }
    }

    document.getElementById("resultado").innerHTML =
    "Cantidad de pares: " + contador;
}