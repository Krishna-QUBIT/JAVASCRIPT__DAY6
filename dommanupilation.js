function addItem() {
  let li = document.createElement("li");
  li.innerText = "Item 1";
  document.getElementById("list").append(li);
}

// remove example
function removeItem() {
  document.getElementById("para").remove();
}

// change button text
function changeBtn() {
  document.querySelectorAll("button")[2].innerText = "Changed!";
}

// before & after example
let newHeading = document.createElement("h3");
newHeading.innerText = "Inserted Before Paragraph";

document.getElementById("para").before(newHeading);

let afterText = document.createElement("h4");
afterText.innerText = "Inserted After Paragraph";

document.getElementById("para").after(afterText);
let newElement = document.createElement("p");
newElement.innerText = "Hello, I am a new paragraph!";

document.getElementById("container").appendChild(newElement);