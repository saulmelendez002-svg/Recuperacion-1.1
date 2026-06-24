let listaPrecios = [100, 250, 500, 1000];
let totalConIva = listaPrecios.map((precio) => {
    return precio * 1.13;
});
console.log(totalConIva);