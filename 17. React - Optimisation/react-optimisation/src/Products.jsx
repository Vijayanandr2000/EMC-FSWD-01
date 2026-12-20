import { useMemo, useState } from 'react';

const productLists = [
  { 'id': 1, 'name': 'Laptop' },
  { 'id': 2, 'name': 'Smartphone' },
  { 'id': 3, 'name': 'Headphones' },
  { 'id': 4, 'name': 'Smartwatch' },
  { 'id': 5, 'name': 'Keyboard' },
  { 'id': 6, 'name': 'Mouse' },
  { 'id': 7, 'name': 'Monitor' },
  { 'id': 8, 'name': 'Tablet' },
  { 'id': 9, 'name': 'Camera' },
  { 'id': 10, 'name': 'Speaker' },
];

function Products() {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState('');

  function handleClick() {
    setCount(count + 1);
  }

  const filteredProducts = useMemo(
    function () {
      return productLists.filter(function (product) {
        console.log('inside filter');

        return product.name.toLowerCase().includes(search.toLowerCase());
      });
    },
    [productLists, search],
  );

  console.log('Parent Component Rendered');

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={handleClick}>Click</button>

      <input
        type="text"
        onChange={function (e) {
          setSearch(e.target.value);
        }}
      />

      {filteredProducts?.map(function (data) {
        return <p>{data.name}</p>;
      })}
    </div>
  );
}

export default Products;
