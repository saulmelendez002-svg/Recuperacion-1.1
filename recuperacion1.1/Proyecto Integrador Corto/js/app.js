fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(listaUsuarios => {
    listaUsuarios.forEach(function(usuario) {
        console.log("Usuario: " + usuario.name);
    });
})
.catch(err => console.log("Error al cargar usuarios"));