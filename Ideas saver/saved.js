let mainSaved = document.getElementById("main");
let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

document.body.contentEditable = false;

function Empty() {
  let savedIdeasMsg = document.createElement("p");
  savedIdeasMsg.innerText = " ''You didn't save any Idea'' ";
  savedIdeasMsg.classList.add("savedIdeasMsg");
  mainSaved.appendChild(savedIdeasMsg);
}

function displayIdeas() {
  mainSaved.innerHTML = "";

  if (ideas.length === 0) {
    Empty();
    return;
  }

  ideas.forEach((idea, index) => {
    let ideaDiv = document.createElement("div");
    ideaDiv.classList.add("ideaBox");
    ideaDiv.dataset.index = index;
    ideaDiv.textContent = idea;
    mainSaved.appendChild(ideaDiv);

    ideaDiv.addEventListener("click", (i) => {
      const ideaIndex = Number(i.target.dataset.index);
      if (document.querySelector(".panel")) return;

      let panel = document.createElement("div");
      panel.classList.add("panel");
      requestAnimationFrame(() => panel.classList.add("show"));

      let editBtn = document.createElement("button");
      editBtn.classList.add("editBtn");
      editBtn.innerText = "Edit";

      let delBtn = document.createElement("button");
      delBtn.classList.add("delBtn");
      delBtn.innerText = "Delete";

      document.body.appendChild(panel);
      panel.appendChild(editBtn);
      panel.appendChild(delBtn);

      editBtn.addEventListener("click", () => {
        let eWindow = document.createElement("div");
        eWindow.classList.add("eWindow");
        requestAnimationFrame(() => eWindow.classList.add("show"));

        let editedIdea = document.createElement("input");
        editedIdea.classList.add("editedIdea");
        editedIdea.placeholder = "Edit your Idea";
        editedIdea.value = ideas[ideaIndex];

        let submitBtn = document.createElement("button");
        submitBtn.classList.add("submitBtn");
        submitBtn.innerText = "Save";

        submitBtn.addEventListener("click", () => {
          ideas[ideaIndex] = editedIdea.value.trim();
          localStorage.setItem("ideas", JSON.stringify(ideas));
          panel.removeChild(eWindow);
          document.body.removeChild(panel);
          displayIdeas();
        });

        let cancelBtn = document.createElement("button");
        cancelBtn.classList.add("cancelBtn");
        cancelBtn.innerText = "Cancel";

        cancelBtn.addEventListener("click", () => {
          panel.removeChild(eWindow);
          document.body.removeChild(panel);
        });

        eWindow.appendChild(editedIdea);
        eWindow.appendChild(submitBtn);
        eWindow.appendChild(cancelBtn);
        panel.appendChild(eWindow);
      });

      delBtn.classList.add("delBtn");
      delBtn.addEventListener("click", () => {
        ideas.splice(ideaIndex, 1);
        localStorage.setItem("ideas", JSON.stringify(ideas));
        document.body.removeChild(panel);
        displayIdeas();
      });

      console.log("your idea number is:", ideaIndex);
      console.log("your idea is:", ideas[ideaIndex]);
    });
  });
}

displayIdeas();

function deleteIdeas() {
  let dBtn = document.createElement("button");
  dBtn.classList.add("dBtn");
  dBtn.innerText = "Delete All";
  dBtn.addEventListener("click", () => {
    if (ideas.length === 0) {
      return;
    }
    let warning = document.createElement("div");
    warning.classList.add("warning");

    let warningMsg = document.createElement("p");
    warningMsg.classList.add("warningMsg");
    warningMsg.innerText = "Are you sure that you want to delete all ideas?";

    let yesBtn = document.createElement("button");
    yesBtn.classList.add("yesBtn");
    yesBtn.innerText = "Yes";
    yesBtn.addEventListener("click", () => {
      mainSaved.innerHTML = "";
      localStorage.removeItem("ideas");
      ideas = [];
      displayIdeas();
      warning.classList.remove("show");
      setTimeout(() => {
        document.body.removeChild(warning);
      }, 300);
      document.body.classList.remove("modal-active");
      setTimeout(() => {
        document.body.classList.remove("show");
      }, 300);
    });
    let noBtn = document.createElement("button");
    noBtn.classList.add("noBtn");
    noBtn.innerText = "No";
    noBtn.addEventListener("click", () => {
      warning.classList.remove("show");
      setTimeout(() => document.body.removeChild(warning), 300);
      document.body.classList.remove("modal-active");
      setTimeout(() => {
        document.body.classList.remove("show");
      }, 300);
    });

    document.body.classList.add("modal-active");
    requestAnimationFrame(() => document.body.classList.add("show"));

    document.body.appendChild(warning);
    warning.appendChild(warningMsg);
    warning.appendChild(yesBtn);
    warning.appendChild(noBtn);

    requestAnimationFrame(() => warning.classList.add("show"));
  });
  document.querySelector(".savedCont").appendChild(dBtn);
}

deleteIdeas();
