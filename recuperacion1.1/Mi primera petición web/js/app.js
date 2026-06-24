fetch('https://jsonplaceholder.typicode.com/todos/1')
.then(respuesta => respuesta.json())
.then(objeto => {
    console.log(objeto);
})
.catch(error => console.error("Ups! Algo salió mal:", error));