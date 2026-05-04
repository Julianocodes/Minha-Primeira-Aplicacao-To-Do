let tasks = []

function saveTasks() {
    try {
        localStorage.setItem('todo_tasks', JSON.stringify(tasks))
    } catch (e) {
        console.warn('localStorage não disponível:', e)
    }
}

function loadTasks() {
    try {
        const raw = localStorage.getItem('todo_tasks')
        tasks = raw ? JSON.parse(raw) : []
    } catch (e) {
        tasks = []
    }
}

function renderTask(task, list) {
    const li = document.createElement('li')
    li.dataset.id = task.id

    const text = document.createElement('span')
    text.textContent = task.text
    text.style.flex = '1'

    const del = document.createElement('span')
    del.className = 'delete'
    del.setAttribute('role', 'button')
    del.setAttribute('aria-label', 'Remover tarefa')
    del.textContent = '❎'

    li.appendChild(text)
    li.appendChild(del)
    list.appendChild(li)
}

function adicionarTarefa() {
    const input = document.querySelector('input')
    const list = document.querySelector('ul')
    if (!input || !list) return

    const value = input.value.trim()
    if (value === '') return

    const task = { id: Date.now().toString(), text: value }
    tasks.push(task)
    saveTasks()
    renderTask(task, list)

    input.value = ''
    input.focus()
}

document.addEventListener('DOMContentLoaded', function () {
    const input = document.querySelector('input')
    const list = document.querySelector('ul')

    if (!input || !list) return


    loadTasks()
    tasks.forEach(t => renderTask(t, list))


    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault()
            adicionarTarefa()
        }
    })

 
    list.addEventListener('click', function (e) {
        if (e.target && e.target.matches('span.delete')) {
            const li = e.target.closest('li')
            if (!li) return
            const id = li.dataset.id
            li.remove()
            tasks = tasks.filter(t => t.id !== id)
            saveTasks()
        }
    })
})


window.adicionarTarefa = adicionarTarefa
    