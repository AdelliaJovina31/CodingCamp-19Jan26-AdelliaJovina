function addToDoList() {
    const toDoInput = document.getElementById('taskInput').value;
    const toDoDate = document.getElementById('dateInput').value;

    if (toDoInput.trim() === '' || toDoDate.trim() === '') {
        alert("Please enter a task.");
        return;
    }

    const toDoList = document.getElementById('toDoList');
    const li = document.createElement('li');
    li.textContent = `${toDoInput} - ${toDoDate}`;
    toDoList.appendChild(li);

    document.getElementById('taskInput').value = '';
    document.getElementById('dateInput').value = '';
}

function deleteToDoList() {

}

function filterToDoList() {

}