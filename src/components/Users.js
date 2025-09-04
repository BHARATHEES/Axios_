import Button from 'react-bootstrap/Button';
import { useEffect, useState } from 'react';

function App() {
  const [users,setUsers]=useState([]);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newWebsite, setNewWebsite] = useState("");
  // const [newStreet, setNewStreet] = useState("");
  // const [newCity, setNewCity] = useState("");


  const [editingId,setEditingId]=useState(null);//it not an open state , it only called when called so it is set to be null

  // create use effect
  useEffect( ()=> {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json() )
    .then((data)=> setUsers(data))
  },[])

  function addUser(){
    const name=newName.trim();
    const email=newEmail.trim();
    const website=newWebsite.trim();
    // const street=newStreet.trim();
    // const city=newCity.trim();


    if(name && email && website){
      fetch('https://jsonplaceholder.typicode.com/users',
        {
          method: "POST",
          body: JSON.stringify({name,email,website}),
          headers:{
            "Content-Type": "application/json; charset=utf-8"
          }
        }
      )
      .then((response)=> response.json())
      .then((data) =>{
        setUsers([...users,data]);
        alert("user added Successfully");
        setNewName("");
        setNewEmail("");
        setNewWebsite("");
        // setNewStreet("");
        // setNewCity("");
      }
    )
    
  }
}

function startEdit(user){
  setEditingId(user.id);
  setNewName(user.name|| "")
  setNewEmail(user.email|| "")
  setNewWebsite(user.website|| "")
}

function updateUser(){
  const name = newName.trim();
  const email = newEmail.trim();
  const website = newWebsite.trim();
  
  if(!editingId|| !name|| !email|| !website)
    return;
  fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`,
    {
      method:"PUT",
      headers:{
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify({name,email,website}) 
    }
    )
    .then((response)=> response.json())
    .then((updated)=> {
      setUsers((prev)=>
        prev.map((u) =>
          u.id===editingId?{ ...u,name,email,website} :u
      )
      );
      alert("user is Updated");
      cancelEdit();
    })
    .catch(() => alert("Update Failed"));
  }


  function cancelEdit(){
    setEditingId(null);
    setNewName("");
    setNewEmail("");
    setNewWebsite("");
  }

function deleteUser(id){
    if(!window.confirm("do you want to delete")) return;
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{method:"DELETE" })
      .then(() => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
        alert("user deleted successfully!")
      }).catch(() => alert("user deleted failed!"))

      }


  return (
    <table className='table table-primary' >
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Website</th>
          {/* <th>Address</th> */}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
        <tr key={user.id} >
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.website}</td>
        {/* <td>{user.address.street},{user.address.city}</td> */}
        <td>
          <Button variant='warning' onClick={()=>{startEdit(user)}}>Edit</Button>
          <Button variant='info' onClick={()=>{deleteUser(user.id)}}>Delete</Button>
        </td>
        </tr>
      )
     }
      </tbody>

      <tfoot>
        <tr>
          <td></td>
          <td><input type='text' placeholder='Enter the name' 
          value={newName}
          onChange={(e) =>
            setNewName(e.target.value)
          }
          /></td>
          <td><input type='email' placeholder='Enter the email'
          value={newEmail}
          onChange={(e) =>
            setNewEmail(e.target.value)
          }
          /></td>
          <td><input type='text' placeholder='enter the website'
          value={newWebsite}
          onChange={(e) =>
            setNewWebsite(e.target.value)
          }
          /></td>
          {/* <td><input type='text' placeholder='enter the street'
          value={newStreet}
          onChange={(e) =>
            setNewStreet(e.target.value)
          }/>
          <input type='text' placeholder='enter the city'
          value={newCity}
          onChange={(e) =>
            setNewCity(e.target.value)
          }
          /></td> */}
          <td>
            {editingId?
            (<><Button variant='danger' onClick={updateUser} >Update User</Button><Button variant='success'onClick={cancelEdit}>cancel</Button></>):
             (<Button variant='primary' onClick={addUser}>add user</Button> )}
          </td>

        </tr>
      </tfoot>
    </table>
  );
}
        
      

export default App;