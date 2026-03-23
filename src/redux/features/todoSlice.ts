import { createSlice, nanoid } from "@reduxjs/toolkit";

interface initialState {
    todos: {
        id: string;
        text: string;
        completed: boolean;
    }[]
};

const initialState: initialState = {
    todos: [{
        id: nanoid(),
        text: "My first todo",
        completed: false
    }]
};

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos.push({
                id: nanoid(),
                text: action.payload,
                completed: false
            });
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        }
    }
});

export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;

export default todoSlice.reducer;