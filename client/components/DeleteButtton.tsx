import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteTodo } from '../apis/todos'

interface Props {
  id: number
}

function DeleteButton({ id }: Props) {
  const queryClient = useQueryClient()

  const deleteMutation = useMutation({
    mutationFn: () => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Todos'] })
    },
  })

  const handleDelete = () => {
    console.log('deleting', id)
    deleteMutation.mutate()
  }

  return (
    <>
      <button onClick={handleDelete}>X</button>
    </>
  )
}

export default DeleteButton
