import { useState } from 'react'
import { addTodo } from '../apis/todos'
import { useMutation, useQueryClient } from '@tanstack/react-query'

// eslint-disable-next-line no-unused-vars
function AddTodo() {
  const [details, setDetails] = useState('')
  const [priority, setPriority] = useState('')
  const numbers = [1, 2, 3, 4, 5]

  const queryClient = useQueryClient()

  const addTodoMutation = useMutation({
    mutationFn: (data: {
      details: string
      priority: number
      completed: boolean
    }) => addTodo(data.priority, data.details, data.completed),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Todos'] })
      setDetails('')
      setPriority('')
    },
  })

  const handleSubmit = (details, priority) => {
    addTodoMutation.mutate({
      details: details.trim(),
      priority: Number(priority),
      completed: false,
    })
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (details.trim() === '' || priority === '') return
          handleSubmit(details, priority)
        }}
      >
        <label htmlFor="task-details">What needs to be done?</label>
        <input
          id="task-details"
          onChange={(event) => setDetails(event.target.value)}
          value={details}
          type="text"
          placeholder="What needs to be done?"
        />
        <div></div>

        <label htmlFor="priority">
          priority:
          <select
            value={priority}
            id="priority"
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value={''}>Select a number</option>
            {numbers.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </form>
      {details.trim() !== '' && priority !== '' && (
        <button
          onClick={() => {
            handleSubmit(details, priority)
          }}
        >
          Submit
        </button>
      )}
    </div>
  )
}

export default AddTodo
