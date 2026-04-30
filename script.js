const taskInp=document.querySelector("#taskInput");
const btnAdd=document.querySelector(".btn-add");
const taskContainer= document.querySelector('#task-container');
const taskList=[];
const pending=document.querySelector('#pendingCount');
const completed=document.querySelector('#doneCount');
const total=document.querySelector('#totalCount');
const allBtn=document.querySelector('#all-filter');
const activeBtn=document.querySelector('#active-filter');
const completedBtn=document.querySelector('#completed-filter');

function addItem() {
    const value = taskInp.value.trim();
    
    if (value) {
        const newTask = { id: Date.now(), value: value, completed: false };
        taskList.push(newTask);
        
        renderTask(newTask);
        
        taskInp.value = "";
        statsUpdate();
        saveData();
    } else {
        alert("Enter valid value");
    }
}

function removeItem(id){
    const index= taskList.findIndex(item => item.id === id);
    if (index !== -1){
        taskList.splice(index,1);
        const li = document.getElementById(`item-${id}`);
        if (li) { li.remove()}; 
        statsUpdate();
        saveData();     
    }
}


function statsUpdate(){
    const taskCompleted=taskList.filter(trueList=> trueList.completed===true);
    const taskRemaining=taskList.filter(falseList=> falseList.completed===false);
    completed.innerText=taskCompleted.length;
    pending.innerText=taskRemaining.length;
    total.innerText=taskList.length;

    const activeList=taskList.filter(item=> item.completed===false);
    const completedList=taskList.filter(item=> item.completed===true);


    const footerCount=document.querySelector('#footerCount');
    footerCount.innerText=`${taskRemaining.length} tasks left`;
}

// Filter Buttons //
function showAll(){
    allBtn.classList.add('active');
    activeBtn.classList.remove('active');
    completedBtn.classList.remove('active');
    document.querySelectorAll('li').forEach(element=> {
        element.style.display='';
    })
}

function showActive(){
    allBtn.classList.remove('active');
    activeBtn.classList.add('active');
    completedBtn.classList.remove('active');
    const activeElement= document.querySelectorAll('li');
    activeElement.forEach(element => {
        if (element.classList.contains('checked')) {
            element.style.display='none';           
        }
        else{
            element.style.display='';
        }
    });
}

function showCompleted(){
    allBtn.classList.remove('active');
    activeBtn.classList.remove('active');
    completedBtn.classList.add('active');
    const completedElement= document.querySelectorAll('li');
    completedElement.forEach(element => {
        if (!element.classList.contains('checked')) {
            element.style.display='none';           
        }
        else{
            element.style.display='';
        }
    });
}
//-----------------------------------------------------------------------//

function deleteCompleted(){
    document.querySelectorAll('li').forEach(element => {
        if (element.classList.contains('checked')) {
            const id=Number(element.id.slice(5));          
            removeItem(id);
            element.remove();
        }
    });
}

function saveData() {
    localStorage.setItem("data", JSON.stringify(taskList));
}

function renderTask(task) {
    const taskUlList = document.querySelector("ul");
    
    const newItem = document.createElement('li');
    newItem.textContent = task.value;
    newItem.id = `item-${task.id}`;
    
    if (task.completed) {
        newItem.classList.add('checked');
    }
    
    const removeBtn = document.createElement('button');
    removeBtn.className = "removeBtn";
    removeBtn.innerText = "delete";
    removeBtn.onclick = () => { removeItem(task.id); };
    
    newItem.appendChild(removeBtn);
    taskUlList.appendChild(newItem);
}

function showTask() {
    const saved = localStorage.getItem("data");
    
    if (saved) {
        const savedTasks = JSON.parse(saved);
        
        savedTasks.forEach(task => {
            taskList.push(task);
            renderTask(task);
        });
    }
    statsUpdate();
}

taskContainer.addEventListener('click',(e)=>{
    if (e.target.tagName==='LI') {
        e.target.classList.toggle("checked");
        const liId=e.target.id.slice(5);
        const item= taskList.find(obj => obj.id===Number(liId))
        if (item) {
            item.completed = !item.completed;
            statsUpdate();
            saveData();
        }
    }
})

btnAdd.addEventListener("click",()=>{   
    addItem();
    saveData();
    statsUpdate();   
});

taskInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addItem();
        saveData();
    }
});

showTask();