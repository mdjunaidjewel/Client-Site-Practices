
import { useEffect, useState } from 'react';
import './App.css'
import Users from './Components/Users';

function App() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:300/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  },[])
  return (
    <>
      <h2>User Management</h2>
    <Users users ={users}></Users>
    </>
  )
}

export default App
