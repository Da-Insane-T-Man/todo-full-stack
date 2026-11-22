export interface Todos extends TodosData {
  id: number
}

export interface TodosData {
  taskDetails: string
  priority: number
  completed: boolean
}
