import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function ToDoList() {
    let [todos, setTodos] = useState([{task: "Sample task", id: uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos((prevTodos) => {
            return [...prevTodos, {task: newTodo, id: uuidv4(), isDone: false}]
        });
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id) => {
        setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
    };

    let upperCaseAll = () => {
        setTodos((prevTodos) => prevTodos.map((todo) => {
            return {
                ...todo,
                task: todo.task.toUpperCase()
            }
        }));
    };

    let uppercaseOne = (id) => {
        setTodos((prevTodos) => prevTodos.map((todo) => {
            if(todo.id == id) {
                return {
                    ...todo,
                    task: todo.task.toUpperCase()
                }
            } else {
                return todo;
            }
        }));
    };

    let markAsDone = (id) => {
        setTodos((prevTodos) => prevTodos.map((todo) => {
            if(todo.id == id) {
                return {
                    ...todo,
                    isDone: true
                }
            } else {
                return todo;
            }
        }));
    };

    let markAllDone = () => {
        setTodos((prevTodos) => prevTodos.map((todo) => {
            return {
                ...todo,
                isDone: true
            }
        }));
    };

    return(
        <div>
            <input type="text" name="list" value={newTodo} onChange={updateTodoValue} placeholder="add a task" />
            <button onClick={addNewTask}>Add task</button><br /><br />
            <hr />
            <h3>Tasks to do</h3>
            <ul>
                {
                    todos.map((todo) => (<li key={todo.id}><span style={todo.isDone ? {textDecorationLine: "line-through"} : {}}>{todo.task}</span> 
                        <button onClick={() => deleteTodo(todo.id)}>Delete task</button>
                        <button onClick={() => uppercaseOne(todo.id)}>Uppercase one</button>
                        <button onClick={() => markAsDone(todo.id)}>Mark as done</button>
                    </li>))
                }
            </ul>
            <br /><br />
            <button onClick={upperCaseAll}>Uppercase All</button>
            <button onClick={markAllDone}>Mark all done</button>
        </div>
    )
}