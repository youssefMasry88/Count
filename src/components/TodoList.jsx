import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, deleteTodo , clearTodos}) {
    if (todos.length === 0) {
        return <p className="text-center text-gray-500">No todos available</p>;
    }
  return (
    <div>
        <ul>
            {todos.map((todo , index) => (
                <TodoItem todo={todo} key={index} deleteTodo={deleteTodo} index={index} />
            ))}
        </ul>
        <button onClick={clearTodos}>Clear</button>
    </div>
  )
}
