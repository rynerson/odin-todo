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
    buildModal();
    
    
    
}
function buildModal(id = null){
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
    if(id !==null){
    submitBehavior(id);
    }
    else{
        submitBehavior();
    }
    
    
    
    defaultProject.append(addTDButton);
    container.append(defaultProject);

}
function submitBehavior(id=null){
    
    
    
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
              if(id == null){
              addTodoToProject(title,description,dueDate,readValue);
              }
              else if(id !== true){
                editTodo(title, description, dueDate, readValue, id);
              }
              
            }

    });

    
    
}

function editTodo(title, description, dueDate, readValue, myID){
    //edit the array
    const todo = todo.find(todo=>todo.id === myID);
    if(todo){
        todo.title = title;
        todo.dueDate = dueDate;
        todo.readValue = readValue;
        todo.myID = myID;
    }
    //edit the dom item
    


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
        buildModal(todo.todoID);
        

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


