export const greeting = "Hello, Odinite!";
class Todo{
    constructor(title,description,dueDate,priority,notes){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
    }
}
function startup(){
    const workSpace = document.createElement("div");
    workSpace.className = "workspace";
    
    const defaultProject = document.createElement("div");
    const addTDButton = document.createElement('button');
    const modal = document.querySelector("dialog");
    addTDButton.textContent = 'Add Todo';
    addTDButton.addEventListener('click',()=>{
        modal.showModal();

    });
    
    defaultProject.append(addTDButton);
    workSpace.append(defaultProject);
    document.body.appendChild(workSpace);
    
}

document.addEventListener("DOMContentLoaded", () => {
    startup();
});


