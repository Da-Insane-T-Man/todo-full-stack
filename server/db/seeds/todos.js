/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed (knex) {
  // Deletes ALL existing entries
  await knex('todos').del()
  await knex('todos').insert([
  {
    "id": 1,
    "task_details": "Buy groceries",
    "priority": 1,
    "completed": false
  },
  {
    "id": 2,
    "task_details": "Finish the project proposal",
    "priority": 3,
    "completed": false
  },
  { 
    "id": 3,
    "task_details": "Water the plants",
    "priority": 2,
    "completed": true
  },
  {
    "id": 4,
    "task_details": "Book a dentist appointment",
    "priority": 2,
    "completed": false
  },
  {
    "id": 5,
    "task_details": "Reply to Alex's email",
    "priority": 1,
    "completed": true
  },
  {
    "id": 6,
    "task_details": "Clean the kitchen",
    "priority": 1,
    "completed": false
  },
  {
    "id": 7,
    "task_details": "Read a chapter of a book",
    "priority": 3,
    "completed": false
  },
  {
    "id": 8,
    "task_details": "Take out the recycling",
    "priority": 2,
    "completed": true
  },
  ])
};
