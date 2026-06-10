import './style.css'

const input = document.getElementById('taskInput')
const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')

function addTask() {
  const text = input.value.trim()
  if (!text) return

  const li = document.createElement('li')
  li.textContent = text
  li.addEventListener('click', () => {
    li.classList.toggle('done')
  })

  taskList.appendChild(li)
  input.value = ''
}

addBtn.addEventListener('click', addTask)
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask()
})