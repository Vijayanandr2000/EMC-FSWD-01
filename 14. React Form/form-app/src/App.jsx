import { useState } from 'react';
import './App.css';

function App() {
  // const [name, setName] = useState('');
  // const [email, setEmail] = useState('');
  // const [dob, setDob] = useState('');
  const [user, setUser] = useState({});
  const [users, setUsers] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    console.log('click', user);
    setUsers([...users, user]);
  }

  function handleChange(e) {
    // console.log(e.target.id, e.target.value);

    let key = e.target.id;
    let value = e.target.value;

    setUser(function (prev) {
      return {
        ...prev,
        [key]: value,
      };
    });
  }

  return (
    <>
      <form className="userInfoForm" onSubmit={handleSubmit}>
        <caption>User Information</caption>
        {/* <div>
          <input type="radio" id="req" />
          <label htmlFor="req">Make Field Required</label>
        </div> */}

        <input
          required
          type="text"
          id="name"
          placeholder="Enter your name..."
          onChange={handleChange}
          minLength={3}
        />

        <input
          required
          type="email"
          id="email"
          placeholder="Enter your email..."
          onChange={handleChange}
        />

        <input
          required
          type="date"
          id="dob"
          placeholder="Enter your dob..."
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>

      <br />

      <table className="userInfoTable" border={1}>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>DOB</th>
        </tr>

        <tr>
          <td>Vijay</td>
          <td>abc@gmail.com</td>
          <td>01/01/1000</td>
        </tr>

        {users.map(function (user) {
          return (
            <tr>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.dob}</td>
            </tr>
          );
        })}
      </table>
    </>
  );
}

export default App;
