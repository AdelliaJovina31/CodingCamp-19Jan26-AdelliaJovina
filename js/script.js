let todos = [];
let editIndex = null;

document.addEventListener('DOMContentLoaded', () => {
    renderToDoList();
});

function addToDoList() {
    const toDo = document.getElementById('to-do').value;
    const dueDate = document.getElementById('due-date').value;

    if (toDo === '' || dueDate === '') {
        alert("Please enter a task and a date.");
        return;
    }
    
    const newToDo = {
        task: toDo,
        date: dueDate,
        completed: false
    };
    todos.push(newToDo);

    todos.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    renderToDoList();

    document.getElementById('to-do').value = '';
    document.getElementById('due-date').value = '';
}

function completeToDo(index) {
    todos[index].completed = !todos[index].completed;
    renderToDoList();
}

function openEditModal(index) {
    editIndex = index;

    document.getElementById('edit-task').value = todos[index].task;
    document.getElementById('edit-date').value = todos[index].date;

    const modal = document.getElementById('editModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeEditModal() {
    const modal = document.getElementById('editModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function openDeleteModal(index) {
    editIndex = index;

    const modal = document.getElementById('deleteModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function openDeleteAllModal(index) {
    editIndex = index;

    const modal = document.getElementById('deleteAllModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeDeleteAllModal() {
    const modal = document.getElementById('deleteAllModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function saveEdit() {
    if (editIndex === null) return;

    todos[editIndex].task = document.getElementById('edit-task').value;
    todos[editIndex].date = document.getElementById('edit-date').value;

    todos.sort((a, b) => new Date(a.date) - new Date(b.date));

    closeEditModal();
    renderToDoList();
}

function renderEmptyRow() {
    const tbody = document.querySelector('tbody');

    const row = document.createElement('tr');
    row.innerHTML = `
        <td colspan="4" class="text-center text-gray-500 py-4">
            No task found
        </td>
    `;
    tbody.appendChild(row);
}

function renderToDoList() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    if (todos.length === 0) {
        renderEmptyRow();
        return;
    }

    todos.forEach((todo, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="border-b px-15 py-2">${todo.task}</td>
            <td class="border-b px-7 py-2">${todo.date}</td>
            <td class="border-b px-7 py-2">${todo.completed ? 'Completed' : 'Pending'}</td>
            <td class="border-b px-7 py-2 ">
                <div class="flex items-center justify-center gap-2">
                    <button onclick="completeToDo(${index})">
                        <span class="material-symbols-outlined ${
                            todo.completed ? 'text-gray-400' : 'text-green-500'
                        }">
                            ${todo.completed ? 'refresh' : 'check_circle'}
                        </span>
                    </button>
                    <button onclick="openEditModal(${index})">
                        <span class="material-symbols-outlined text-yellow-500">
                            edit_square
                        </span>
                    </button>
                    <button onclick="openDeleteModal('${index}')">
                        <span class="material-symbols-outlined text-red-500">
                            delete
                        </span>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function deleteToDo(index) {
    todos.splice(index, 1);
    renderToDoList();

    const modal = document.getElementById('deleteModal');
    modal.classList.add('hidden');
}

function deleteToDoList() {
    todos = [];
    renderToDoList();

    const modal = document.getElementById('deleteAllModal');
    modal.classList.add('hidden');
}

function filterToDoList() {
    const filters = document.getElementById('filters');

    filters.style.display = filters.style.display === 'none' ? 'block' : 'none';
}

function filterToDoByStatus(status) {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    let filteredTodos = todos;
    if (status === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    } else if (status === 'pending') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else {
        filteredTodos = todos;
    }

    if (filteredTodos.length === 0) {
        renderEmptyRow();
        return;
    }

    filteredTodos.forEach(todo => {
        const index = todos.indexOf(todo);
        const row = document.createElement('tr');

        row.innerHTML = `
            <td class="border-b px-15 py-2">${todo.task}</td>
            <td class="border-b px-7 py-2">${todo.date}</td>
            <td class="border-b px-7 py-2">${todo.completed ? 'Completed' : 'Pending'}</td>
            <td class="border-b px-7 py-2">
                <div class="flex items-center justify-center gap-2">
                    <button onclick="completeToDo(${index})">
                        <span class="material-symbols-outlined ${
                            todo.completed ? 'text-gray-400' : 'text-green-500'
                        }">
                            ${todo.completed ? 'refresh' : 'check_circle'}
                        </span>
                    </button>
                    <button onclick="openEditModal(${index})">
                        <span class="material-symbols-outlined text-yellow-500">
                            edit_square
                        </span>
                    </button>
                    <button onclick="openDeleteModal('${index}')">
                        <span class="material-symbols-outlined text-red-500">
                            delete
                        </span>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}