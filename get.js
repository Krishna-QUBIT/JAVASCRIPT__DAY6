function getData() {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(response => response.json())
    .then(data => {
        console.log(data);
        document.body.innerHTML += "<p>" + data.title + "</p>";
    })
    .catch(error => console.log(error));
}