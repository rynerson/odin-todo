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
    addTDButton.textContent = 'Add Todo';
    addTDButton.addEventListener('click',()=>{

    });
    defaultProject.append(addTDButton);
    workSpace.append(defaultProject);
    document.body.appendChild(workSpace);
    
}


startup();

