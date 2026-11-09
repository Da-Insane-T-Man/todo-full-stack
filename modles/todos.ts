export interface todos extends TodosData{
  id: number
}

export interface TodosData{
  taskDetails: string
  priority: number
  completed: boolean
}