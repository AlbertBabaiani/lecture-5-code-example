// const heading = document.getElementById("title");
// //   console.log([...heading.classList]);

// //   heading.classList.remove("dark-text");

// // toggle

// //   heading.style.color = "red";
// //   heading.style.backgroundColor = "blue";
// //   heading.style.fontSize = "3rem";
// //   heading.style.textAlign = "center";

// //   heading.innerText = "DOM";
// console.log(heading.innerText);

// const btn = document.getElementById("btn");

// //   btn.onclick = () => {
// //     console.log("clicked - Method 1");
// //   };

// //   btn.onclick = () => {
// //     console.log("clicked - Method 2");
// //   };

// btn.addEventListener("mouseleave", () => {
//   heading.classList.add("main-title");
// });

// const btn1 = document.getElementById("btn-1");

// btn1.addEventListener("click", () => {
//   heading.classList.remove("main-title");
// });

// const body = document.body;

// const btn2 = document.getElementById("btn-2");

// btn2.addEventListener("click", () => {
//   body.classList.toggle("dark-theme");
// });

// const a = document.querySelector("a");
// a.href = "https://google.com";

// a.setAttribute("target", "_blank");
// console.log(a.href);

const container = document.querySelector(".input");

const input = container.querySelector("#todo-input");

const btn = container.querySelector(".primary-btn");

const text = document.getElementById("text");

const todos_container = document.querySelector(".todos");

// input.addEventListener("input", () => {
//   console.log(input.value);

//   text.textContent = input.value;
// });

const quantity = document.getElementById("quantity");
let counter = 0;

btn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = input.value;

  li.style.fontSize = "2rem";
  li.style.marginBottom = "3rem";
  li.style.borderBottom = "1px solid black";

  todos_container.prepend(li);

  counter++;
  quantity.textContent = counter;
  input.value = "";
});
