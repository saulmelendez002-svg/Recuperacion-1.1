let listaEdades = [14, 17, 19, 22, 15, 30];
let pasanLaDisco = listaEdades.filter(edad => {
    return edad >= 18;
});
console.log(pasanLaDisco);