fetch('https://pokeapi.co/api/v2/pokemon/ditto')
.then(res => res.json())
.then(pokemon => {
    console.log(`Nombre: ${pokemon.name}`);
    console.log(`Peso: ${pokemon.weight}`);
})
.catch(err => console.error("Error en la busqueda:", err));