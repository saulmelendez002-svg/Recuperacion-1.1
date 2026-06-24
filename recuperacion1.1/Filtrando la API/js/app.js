fetch('https://jsonplaceholder.typicode.com/todos/1')
.then(respuesta => respuesta.json())
.then(todo => {
    console.log(`El título es: ${todo.title}`);
})
.catch(error => console.error("Error:", error));