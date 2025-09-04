import React, { useEffect, useState } from 'react'

function Command() {
    const [cmds,setCmds]=useState([]);

    useEffect( () => {
        fetch('https://jsonplaceholder.typicode.com/comments')
        .then((response)=> response.json())
        .then((data)=>setCmds(data))
    })
  return (
    <table className='table'>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Body</th>
            </tr>
        </thead>
        <thead>
            {cmds.map((cmd)=>
            <tr key={cmd.id}>
                <td>{cmd.id}</td>
                <td>{cmd.name}</td>
                <td>{cmd.email}</td>
                <td>{cmd.body}</td>

            </tr>
            )}
        </thead>
        <tfoot>
            <td></td>
            <td><input type='text' placeholder='enter the name' 
            onChange={(e)=>
                setNew
            } /></td>
        </tfoot>
    </table>
  )
}

export default Command
