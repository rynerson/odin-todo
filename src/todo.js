export const greeting = "Hello, Odinite!";
const myTodoArr = [];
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
    
    const container = document.getElementById("container");
    const defaultProject = document.getElementById("defaultProject");
    const addTDButton = document.createElement('button');
    const modal = document.querySelector("dialog");

    addTDButton.textContent = 'Add Todo';
    addTDButton.addEventListener('click',()=>{
        modal.showModal();

    });
    const closeButton = document.querySelector("dialog button");
    // "Close" button closes the dialog
    closeButton.addEventListener("click", () => {
        modal.close();
    });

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
              addTodoToProject(title,description,dueDate,readValue);
              
            }
        
            
        });

    
    
    defaultProject.append(addTDButton);
    container.append(defaultProject);
    
    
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
        deleteItem(todo.todoID);

    });


    item.append(title_p,dueDate_p, deleteTodo);
    defaultProject.appendChild(item);
    item.addEventListener("click",(event)=>{
        displayMoreInfo(todo.todoID);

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
function displayMoreInfo(myID){
    //const search = myTodoArr.find(t=>t.id ===id);

};

document.addEventListener("DOMContentLoaded", () => {
    startup();
});


