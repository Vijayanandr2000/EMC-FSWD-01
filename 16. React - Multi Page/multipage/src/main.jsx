import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import ReactRouter from './ReactRouter.jsx';
import Button from './components/Button/Button.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <ReactRouter/> */}
    <Button
      label={'Btn-1'}
      varient={'primary'}
      click={function () {
        console.log('Btn-1 clicked');
      }}
    />
    <Button
      label={'Btn-2'}
      varient={'secondary'}
      click={function () {
        console.log('Btn-2 clicked');
      }}
    />
  </StrictMode>,
);
