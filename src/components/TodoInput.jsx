import React, { useState } from 'react'

const TodoInput = ( {addTodo}) => {
    const [value, setValue] = useState('')
    const handleAdd = () => {
        if ( value.trim()==='' ) return;
        addTodo(value);
        setValue('');
    };    
      const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };
  return (
    <div className="mb-4">
        <label htmlFor="todo-input" className="sr-only">TodoInput</label>
        <input type="text" value={value} onChange={(e) => {setValue(e.target.value) }} onKeyDown={handleKeyDown} id="todo-input" className="border border-gray-300 rounded-2xl p-2 w-full" placeholder="Enter todo" />
        <button type="submit" className="bg-blue-500 text-white rounded-2xl p-2 ml-2" onClick={handleAdd}>Add</button>
    </div>
  )
}

export default TodoInput