import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function ToDo() {
    const [todos,setTodos]=useState([]);

    useEffect( () => {
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then((response)=> response.json())
        .then((data)=>setTodos(data))
    })
  return (
    <table className='table'>
        <thead>
            <tr>
                <th>Id</th>
                <th>title</th>
                <th>Completed</th>
                <th>Action</th>
            </tr>
        </thead>
        <thead>
            {todos.map((todo)=>
            <tr key={todo.id}>
                <td>{todo.id}</td>
                <td>{todo.title}</td>
                <td>{String(todo.completed)}</td>
                <td><Button variant='danger' >Summit</Button></td>

            </tr>
            )}
        </thead>
    </table>
  )
}

export default ToDo
