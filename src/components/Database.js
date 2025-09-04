import Button from 'react-bootstrap/Button';
import { useEffect, useState } from 'react';

function Database() {
  const [users,setUsers]=useState([]);

  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newCity, setNewCity] = useState("");
  // const [newStreet, setNewStreet] = useState("");
  // const [newCity, setNewCity] = useState("");


  const [editingId,setEditingId]=useState(null);//it not an open state , it only called when called so it is set to be null

  // create use effect
  useEffect( ()=> {
    fetch('http://localhost:3001/users')
    .then((response) => response.json() )
    .then((data)=> setUsers(data))
  },[])

  function addUser(){
    const name=newName.trim();
    const age=newAge.trim();
    const city=newCity.trim();
    // const street=newStreet.trim();
    // const city=newCity.trim();


    if(name && age && city){
      fetch('http://localhost:3001/users',
        {
          method: "POST",
          body: JSON.stringify({name,age,city}),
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
        setNewAge("");
        setNewCity("");
        // setNewStreet("");
        // setNewCity("");
      }
    )
    
  }
}

function startEdit(user){
  setEditingId(user.id);
  setNewName(user.name|| "")
  setNewAge(user.age|| "")
  setNewCity(user.city|| "")
}

function updateUser(){
  const name = newName.trim();
  const age = newAge;
  const city = newCity.trim();
  
  if(!editingId|| !name|| !age|| !city)
    return;
  fetch(`http://localhost:3001/users/${editingId}`,
    {
      method:"PUT",
      headers:{
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify({name,age,city}) 
    }
    )
    .then((response)=> response.json())
    .then((updated)=> {
      setUsers((prev)=>
        prev.map((u) =>
          u.id===editingId?{ ...u,name,age,city} :u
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
    setNewAge("");
    setNewCity("");
  }

function deleteUser(id){
    if(!window.confirm("do you want to delete")) return;
      fetch(`http://localhost:3001/users/${id}`,{method:"DELETE" })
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
          <th>Age</th>
          <th>City</th>
          {/* <th>Address</th> */}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
        <tr key={user.id} >
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.age}</td>
        <td>{user.city}</td>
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
          <td><input type='email' placeholder='Enter the age'
          value={newAge}
          onChange={(e) =>
            setNewAge(e.target.value)
          }
          /></td>
          <td><input type='text' placeholder='enter the city'
          value={newCity}
          onChange={(e) =>
            setNewCity(e.target.value)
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
        
      

export default Database;