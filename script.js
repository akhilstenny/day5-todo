"use strict";
const task_input=document.getElementById("task_input")
const add_button=document.getElementById("add_button")
const task_list=document.getElementById("task_list")

function addTask(){
    const text=task_input.value.trim();

    if(text===""){
        task_input.value="";
        task_input.focus();
        return;
    }
  const li = document.createElement("li");
  li.textContent = text;

  const delete_button=document.createElement("button");
  delete_button.textContent="Delete";
  delete_button.type="button";
  delete_button.addEventListener("click",() => {
    li.remove();
  });

  li.appendChild(delete_button);
  task_list.appendChild(li);

  task_input.value = "";
  task_input.focus();
}

add_button.addEventListener("click", addTask);

task_input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});