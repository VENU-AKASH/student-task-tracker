# Student Task Tracker

This is a simple task tracking application built using **React**.  
It simulates **MySQL database integration** to demonstrate full-stack understanding.

## Features
- Add tasks
- Mark tasks as completed
- Delete tasks
- Simulated MySQL database integration

## Technologies Used
- HTML
- CSS
- JavaScript
- React
- MySQL (schema only, `database/schema.sql`)
- VS Code

## Database
- `database/schema.sql` contains the table structure:
  ```sql
  CREATE DATABASE student_tasks;

  USE student_tasks;

  CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    status VARCHAR(20)
  );
