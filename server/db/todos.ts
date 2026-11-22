import { Todos } from '../../modles/todos'
import db from './connection'

const columns = ['id', 'task_details as taskDetails', 'priority', 'completed']

export async function getTodos() {
  const result = await db('todos').select(...columns)
  console.log(result)
  return result as Todos[]
}

export async function getTodoById(id) {
  const result = await db('todos')
    .select(...columns)
    .where({ id })
    .first()
  console.log(result)
  return result as Todos
}

export async function addTodo(data: Todos) {
  const [todo] = await db('todos')
    .insert({
      task_details: data.taskDetails,
      priority: data.priority,
      completed: data.completed,
    })
    .returning(columns)
  return todo as Todos
}

export async function updateTodo(id: number, data) {
  const [todo] = await db('todos')
    .where({ id })
    .update({
      task_details: data.taskDetails,
      priority: data.priority,
      completed: data.completed,
    })
    .returning(columns)
  return todo as Todos
}

export async function deleteTodo(id: number) {
  return await db('todos').where({ id }).delete()
}
