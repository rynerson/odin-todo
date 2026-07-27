
const myTodoArr = [];
let currentID = null;

//class for creating todos for the list
class Todo{
    constructor(title,description,dueDate,priority,notes){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.todoID = self.crypto.randomUUID();
    }
}
function startup(){
    buildModal();
    
    
    
}
function buildModal(){
    
    const btn = document.querySelector("#addTD");
    const modal = document.querySelector("dialog");
    
    btn.addEventListener('click',()=>{
        submitBehavior();
        modal.showModal();
        

    });
    const closeButton = document.querySelector("dialog button");
    // "Close" button closes the dialog
    closeButton.addEventListener("click", () => {
        modal.close();
    });
    
    }
function submitBehavior(){
    
    
    
        const form = document.querySelector("form");
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            // Get form data
            const title = document.getElementById('title').value;
            const description = document.getElementById('description').value;
            const dueDate = document.getElementById('dueDate').value;
            const selectedRadio = document.querySelector('input[name="priority"]:checked');
            if(selectedRadio){
              const readValue = selectedRadio.value;
              console.log("Selected option (JavaScript):", readValue);
              //check whether or not the id is present to determine if we are editing or creating
              if(currentID == null){
              addTodoToProject(title,description,dueDate,readValue);
              }
              else{
                editTodo(title, description, dueDate, readValue, currentID);
              }
              
            }
            currentID = null;
            document.querySelector("dialog").close();

    });

    
    
}

function editTodo(title, description, dueDate, priority, myID){
    //edit the array
    const todo = myTodoArr.find(todo => todo.todoID === myID);

    if(todo){
        todo.title = title;
        todo.description = description;
        todo.dueDate = dueDate;
        todo.priority = priority;
    }
    //edit the dom item
    const project = document.getElementById("defaultProject");
    const todoToChange = project.querySelector(`[data-id="${myID}"]`);
      if (todoToChange) {
        const paragraphs = todoToChange.querySelectorAll("p");
        paragraphs[0].textContent = title;
        paragraphs[1].textContent = dueDate;

      }




}

function addTodoToProject(title, description,dueDate,priority){
    const myTodo = new Todo(title,description,dueDate,priority);
    myTodoArr.push(myTodo);
    displayTodo(myTodo);

}
function displayTodo(todo){

    const defaultProject = document.getElementById("defaultProject");
    const item = document.createElement("div");
    item.classList.add("todo_item");

    item.dataset.id = todo.todoID;

    const title = todo.title;
    const date = todo.dueDate;

    const title_p = document.createElement("p");
    title_p.textContent = title;
    const dueDate_p = document.createElement("p");
    dueDate_p.textContent = date;
    const deleteTodo = document.createElement("button");
    deleteTodo.textContent = "Delete";
    deleteTodo.classList.add("deleteBtn");
    deleteTodo.addEventListener("click",(event)=>{
        event.stopPropagation();
        deleteItem(todo.todoID);

    });


    item.append(title_p,dueDate_p, deleteTodo);
    defaultProject.appendChild(item);
    item.addEventListener("click",(event)=>{
        currentID = todo.todoID;
        document.querySelector("dialog").showModal();
        

    });
    



}
function deleteItem(myID){
    //remove item from the array
    const index = myTodoArr.findIndex(todo=>todo.todoID === myID);
    if (index !== -1) {
          myTodoArr.splice(index, 1);
        }
    //remove item from the DOM
    const project = document.getElementById("defaultProject");
    const todoToRemove = project.querySelector(`[data-id="${myID}"]`);
      if (todoToRemove) {
        todoToRemove.remove();
      }
}


document.addEventListener("DOMContentLoaded", () => {
    startup();
});


