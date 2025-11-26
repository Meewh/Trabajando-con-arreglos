// Array extraño
const strangeArray = [
  "Zero",
  function () {
    alert("Hola soy una función en un array");
  },
  typeof 22,
  typeof null,
  "Go lang",
  typeof undefined,
  "Cobol",
  "I'm programmer",
  typeof -2000,
  "Hello world",
  typeof `One is ${1}`,
  typeof { name: "Info", lastname: "last info" },
  typeof (() => true),
  typeof function showNumbers() {
    return "1, 2, 3, 4";
  },
  "Another String",
  typeof ["Hola mundo!"],
  "b is a letter",
  "JavaScript",
];

// Función que recibe por parámetro un array y muestra sus elementos en pantalla
function showList(array) {
  const container = document.getElementById("list");
  container.innerHTML = "";
  // Más info de forEach => https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
  array.forEach((element) => {
    const li = document.createElement("li");
    li.appendChild(document.createTextNode(element));
    container.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", (e) => {
  const typeofResults = [
    "string",
    "number",
    "boolean",
    "undefined",
    "object",
    "function",
    "bigint",
    "symbol"
  ];

  const onlyRealStrings = strangeArray.filter(
    (element) =>
      typeof element === "string" && !typeofResults.includes(element)
  );

  const sortedStrings = onlyRealStrings.sort();

  showList(sortedStrings);
});


document.addEventListener("DOMContentLoaded", (e) => {
  // Escribe tu solución aquí
  // Sugerencia de cómo mostrar el array => showList(strangeArray);
});
