import { memo } from 'react';

function Child({ handleClick }) {
  console.log('Child Component Rendered');

  return (
    <>
      <h1>Child</h1>
      <button>Child button</button>
    </>
  );
}

export default memo(Child);
