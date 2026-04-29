function getData() {
  let name = document.getElementById("name").value;

  let gender = "";
  let radios = document.getElementsByName("gender");
  for (let r of radios) {
    if (r.checked) gender = r.value;
  }

  let skills = [];
  if (document.getElementById("js").checked) skills.push("JS");
  if (document.getElementById("python").checked) skills.push("Python");

  let city = document.getElementById("city").value;

  alert("Name: " + name + "\nGender: " + gender +
        "\nSkills: " + skills + "\nCity: " + city);
}