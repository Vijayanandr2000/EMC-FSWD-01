import { useEffect, useState } from 'react';

function UserData() {
  let [users, setUsers] = useState([]);
  let [err, setErr] = useState('');

  useEffect(function () {
    async function fetchData() {
      try {
        const response = await fetch(
          'https://fake-json-api.mock.beeceptor.com/users',
        );
        const data = await response.json();

        setUsers([...data]);
      } catch (error) {
        console.log(error.message);
        setErr(error.message);
      }
    }
    fetchData();
  }, []);

  function filterUser(searchKey){
    return users.filter(function(user){
      return user.name.includes(searchKey)
    })
  }

  function handleChange(event){
    let search = event.target.value

    const filteredUser = filterUser(search)

setUsers([...filteredUser])

  }

  return (
    <>
      <h1>UserData</h1>

      <input type="text" placeholder='Search the User' onChange={handleChange}/>

      <section>
        {err ? (
          <h1>{err}</h1>
        ) : (
          <>
            {users.map(function (user) {
              return (
                <div class="card">
                  <img src={user.photo} alt="Ezequiel Macejkovic" />
                  <h3>{user.name}</h3>
                </div>
              );
            })}
          </>
        )}
      </section>
    </>
  );
}

export default UserData;
