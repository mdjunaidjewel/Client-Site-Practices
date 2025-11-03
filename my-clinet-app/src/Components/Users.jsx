const Users = ({ users }) => {
    // console.log(users.length)
    const handleAddUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const newUser = { name, email };
        fetch("http://localhost:300/users", {
            method: 'POST',
            headers: {
                'content-type': 'aplication/json'
            },
            body: JSON.stringify(newUser)
        })
            .then(res => res.json())
            .then(data => console.log("After The Data", data));
    }
    return (
      <div>
        Total Users: {users.length}
        <form onSubmit={handleAddUser}>
          <input type="text" name="name" placeholder="Enter Name" /> <br />
          <input type="email" name="email" placeholder="Enter Email" />
          <button>Add User</button>
        </form>
        {users.map((user) => (
          <p key={user._id}>
            {" "}
            Name: {user.name}, <br /> Email:{user.email}
          </p>
        ))}
      </div>
    );
};

export default Users;