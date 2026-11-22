import request from 'superagent'
import { Todos } from '../../modles/todos'

const rootURL = new URL('/api/v1', document.baseURI)

export async function fetchTodos() {
  const res = await request.get(`${rootURL}/todos`)
  return res.body as Todos
}

export async function fetchTodo(id: number) {
  const res = await request.get(`${rootURL}/todos/${id}`)
  return res.body as Todos
}

export async function deleteTodo(id: number) {
  await request.delete(`${rootURL}/todos/${id}`)
}

export async function addTodo(
  priority: number,
  details: string,
  completed: boolean,
) {
  const task = {
    taskDetails: details,
    priority: Number(priority),
    completed: completed,
  }
  const res = await request.post(`${rootURL}/todos`).send(task)
  return res.body
}
