import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo, toggleTodo } from "../redux/features/todoSlice";

const TodoPage = () => {
    const [input, setInput] = useState("");
    const todoList = useSelector((state: any) => state.todoReducer.todos);
    const dispatch = useDispatch();

    const handleDelete = (todo: any) => {
        // Implement delete functionality here
        dispatch(removeTodo(todo.id));
    }

    const handleToggle = (todo: any) => {
        // Implement toggle functionality here
        dispatch(toggleTodo(todo.id));
    }
    return (
        <>
            <div>
                Todo Page
            </div>
            <form className="container mt-5" style={{ maxWidth: "400px" }} onSubmit={(e) => {
                e.preventDefault();
                dispatch(addTodo(input));
                setInput("");
            }}>
                <div className="mb-3">
                    <input type="text" name="todo" placeholder="Enter Todo" className="form-control" required value={input} onChange={(e) => setInput(e.target.value)} />
                </div>
                <button className="btn btn-primary" type="submit">Add Todo</button>
            </form>
            <div className="container-fluid">
                <ul className="navbar-nav">
                    {todoList?.map((todo: any, index: number) => (
                        <div className="container mt-2" key={index}>
                            <li className="nav-item">{todo.text}</li>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(todo)}>Delete</button>
                            <button className={`btn btn-success btn-sm ms-2 ${todo.completed ? "btn-warning" : ""}`} onClick={() => handleToggle(todo)}>{todo.completed ? "Mark Incomplete" : "Mark Complete"}</button>
                        </div>
                    ))}
                </ul>
            </div>
        </>
    );
}

export default TodoPage;