let container = document.getElementsByClassName("container");
let input = document.getElementById("write-ideas");
let saveBtn = document.getElementById("save-idea");
let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
let pBtn = document.createElement("button");
pBtn.innerText = "View Ideas";



function pageChange() {
  let pBtn = document.createElement("button");
  pBtn.classList.add("pbtn");
  pBtn.innerText = "Saved Ideas";
  pBtn.addEventListener("click", () =>{
    window.location.href = "saved.html";
  });
  document.querySelector(".container").appendChild(pBtn);
}

pageChange();



function saveIdeas() {
  if (input.value.trim() === "") return;

  ideas.push(input.value)
  localStorage.setItem("ideas", JSON.stringify(ideas));
  console.log(ideas);

  let msg = document.createElement("div");// creates a msg div.
  msg.classList.add("msg"); 

  msg.style.width = "auto";
  msg.style.minWidth = "150px";
  msg.style.padding = "10px";
  msg.textContent = `"${input.value}" has been saved!`; // msg that is shown
  msg.style.height = "auto";
  msg.style.position = "absolute";
  msg.style.top = "42%";
  msg.style.display = "flex";
  msg.style.alignItems = "center";
  msg.style.justifyContent = "center";
  msg.style.color = "black";
  msg.style.backgroundColor = "whitesmoke";
  msg.style.borderRadius = "10px";
  msg.style.fontSize = "20px";
  msg.style.fontWeight = "Bolder";
  msg.style.transition = " all 0.6s ease";
  document.body.append(msg);

  input.value = "";

  msg.style.opacity = "0";
  setTimeout(() => {
    msg.style.opacity = "1";
  }, 10);
  setTimeout(() => {
    msg.style.opacity = "0";
    setTimeout(() => msg.remove(), 600);
  }, 1400);

  console.log("yes it worked");
}

saveBtn.addEventListener("click", saveIdeas);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    saveIdeas();
  }
});
