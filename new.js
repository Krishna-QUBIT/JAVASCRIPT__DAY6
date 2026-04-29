   let btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    console.log("First event");
});

btn.addEventListener("click", function() {
    console.log("Second event");
});