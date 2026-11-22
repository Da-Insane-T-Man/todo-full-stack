import { fetchTodo, fetchTodos } from '../apis/todos.ts'
import AddTodo from './AddTodo.tsx'
import { useQuery } from '@tanstack/react-query'
import DeleteButton from './DeleteButtton.tsx'

function TodoList() {
  const {
    data: todos,
    isPending,
    isError,
    error,
  } = useQuery({ queryKey: ['Todos'], queryFn: () => fetchTodos() })

  if (isPending) {
    return <p>Loading</p>
  }

  if (isError) {
    return <p>{error.message}</p>
  }

  return (
    <>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.taskDetails}>
              {todo.taskDetails} <DeleteButton id={todo.id} />
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default TodoList
