import React, { useState } from 'react';

function Todo() {
  let [input, setInput] = useState('');
  let [items, setItems] = useState([]);
  let [checked, setChecked] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Submit', input);

    items.push(input);
    setItems([...items]);
  }

  function handleDelete(idx) {
    let filteredData = items.filter(function (data, index) {
      if (index !== idx) {
        return true;
      }
      return false;
    });

    setItems([...filteredData]);

    console.log('delete', idx);
  }

  function handleChecked(idx) {
    if (checked.includes(idx)) {
      let filteredData = checked.filter(function (data, index) {
        if (index !== idx) {
          return true;
        }
        return false;
      });

      setChecked([...filteredData]);
    } else {
      checked.push(idx); //[2, 1]
      setChecked([...checked]);
    }
  }

  return (
    <>
      <h1>TODO</h1>

      <form>
        <input
          type="text"
          placeholder="Enter the Todo Item..."
          onChange={function (event) {
            setInput(event.target.value);
          }}
        />
        <button onClick={handleSubmit}>Add</button>
      </form>

      <ul>
        {/* <li>Item - 1</li>
        <li>Item - 2</li>
        <li>Item - 3</li> */}
        {items.map(function (item, idx) {
          return (
            <>
              <li className={checked.includes(idx) ? 'checked' : ''}>
                {item}{' '}
                <button
                  onClick={function () {
                    handleDelete(idx);
                  }}
                >
                  del
                </button>
                <button
                  onClick={function () {
                    handleChecked(idx);
                  }}
                >
                  {/* Tick */}
                  {checked.includes(idx) ? 'Untick' : 'Tick'}
                </button>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
}

export default Todo;
