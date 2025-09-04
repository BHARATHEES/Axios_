import React from 'react'
import Button from 'react-bootstrap/Button';

import { useEffect, useState } from 'react';

function Posts() {
  const [posts, setPost] = useState([]);
  const [newID, setNewId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");


  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((data) => setPost(data))
  }, [])
  function addpost() {
    const id = newID.trim();
    const title = newTitle.trim();
    const body = newBody.trim();

    if (id && title && body) {
      fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify({ id, title, body }),
        headers: {
          "Content-Type": "application/json; charset=UTF-8"
        }
      })
        .then((response) => response.json())
        .then(data => {
          setPost([...posts, data]);
          alert("post added successfully");
          setNewId("");
          setNewTitle("");
          setNewBody("");
        })
    }
  }
  return (
    <table className='table table-primary'>
      <thead>
        <tr>

          <th>id</th>
          <th>title</th>
          <th>body</th>

        </tr>
      </thead>
      <tbody>
        {posts.map((a) =>
          <tr key={a.id}>
            <td>{a.id}</td>
            <td>{a.title}</td>
            <td>{a.body}</td>


          </tr>
        )
        }

      </tbody>
      <tfoot>
        <tr>
          <td><input type='text' placeholder='Enter ID' value={newID}
            onChange={(e) => setNewId(e.target.value)} /></td>
          <td><input type='text' placeholder='Enter Title' value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          /></td>
          <td><input type='text' placeholder='Enter Body' value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
          /></td>
          <td><Button variant='success' onClick={addpost}> Add </Button></td>
        </tr>
      </tfoot>

    </table>
  )
}

export default Posts;


// import React, { useEffect, useState } from 'react'

// function Posts() {
//     const [posts, setPosts] = useState([]);

//     useEffect( ()=> {
//         fetch('https://jsonplaceholder.typicode.com/posts')
//         .then((response)=> response.json())
//         .then((data)=> setPosts(data))
//     }
//     )
//   return (
//     <div>
//         <table className='table'>
//             <thead>
//                 <tr>
//                     <th>User Id</th>
//                     <th>Id</th>
//                     <th>Title</th>
//                     <th>Body</th>
//                     <t
//                 </tr>
//             </thead>
//             <tbody>
//                 {posts.map((post)=>
//                     <tr key={post.id}>
//                         <td>{post.userId}</td>
//                         <td>{post.id}</td>
//                         <td>{post.title}</td>
//                         <td>{post.body}</td>
//                     </tr>
//                 )}
//             </tbody>
//         </table>
//     </div>
//   )
// }

// export default Posts
