import React from 'react'

const TodoItem = ({ todo, deleteTodo, index}) => {
  return (
    <div>   <li className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg">
      <span className="text-gray-700">{todo}</span>
      <button
        onClick={() => deleteTodo(index)}
        className="text-red-500 hover:text-red-700 font-bold"
      >
        X
      </button>
    </li>
    </div>
  )
}

export default TodoItem