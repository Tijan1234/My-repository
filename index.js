
//TO-DO APP//
const inputElement = document.getElementById("task");
const listItem = document.getElementById("listContainer");

function addTask(){
  if(inputElement.value === ""){
    alert('Please write something');
  }
  else{
    let li = document.createElement("li");
    li.innerHTML = inputElement.value;
    listItem.appendChild(li);
    
    let img = document.createElement("img");
    img. src="trash-solid.svg";
    li.appendChild(img);
  }
  inputElement.value = "";
   saveData();
}

listItem.addEventListener("click", event=>{
  if (event.target.tagName === "LI") {
      event.target.classList.toggle("list");
      saveData();  
  }
  else if(event.target.tagName === "IMG"){
     event.target.parentElement.remove();
     saveData();
  }

  });

function saveData() {
  localStorage.setItem("task", listItem.innerHTML);
  
}

function getData() {
  listItem.innerHTML = localStorage.getItem("task");
  
}
getData();

