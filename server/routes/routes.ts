import express, { Router } from 'express'
import { TodosData } from '../../modles/todos'

import * as db from '../db/todos.ts'

const router = express.Router()
//get'/api/v1/todos'
router.get('/', async (req, res) => {
  try {
    const todos = await db.getTodos()
    res.json(todos)
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error(error)
      res.status(500).send('Something went wrong')
    }
  }
})
//get'/api/v1/todos/id'
router.get('/:id', async (req, res) => {
  try {
    const todo = await db.getTodoById(Number(req.params.id))
    if (!todo) {
      return res.sendStatus(404)
    }
    res.json(todo)
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error(error)
      res.status(500).send('Something went wrong')
    }
  }
})
//post'/api/v1/todos'
router.post('/', async (req, res) => {
  try {
    const todo = await db.addTodo(req.body)
    res.status(201).json(todo)
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error(error)
      res.status(500).send('Something went wrong')
    }
  }
})
//patch'/api/v1/todos/id'
router.patch('/:id', async (req, res) => {
  try {
    const todo = await db.updateTodo(Number(req.params.id), req.body)
    if (!todo) {
      return res.sendStatus(404)
    }
    res.json(todo)
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error(error)
      res.status(500).send('Something went wrong')
    }
  }
})
//delete'/api/v1/todos/id'
router.delete('/:id', async (req, res) => {
  try {
    const count = await db.deleteTodo(Number(req.params.id))
    if (!count) {
      res.sendStatus(404)
    }
    res.json(count)
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error(error)
      res.status(500).send('Something went wrong')
    }
  }
})

export default router
