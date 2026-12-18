import './App.css';

function Home() {
  return <h1>Home</h1>;
}

function About() {
  return <h1>About</h1>;
}

function Contact() {
  return <h1>Contact</h1>;
}

function App() {
  // const [count, setCount] = useState(0);

  console.log('window', window.location);

  return (
    <>
      <nav
        style={{
          display: 'flex',
          gap: '10px',
        }}
      >
        <a href="./home.html">Home</a>
        <a href="./about.html">About</a>
        <a href="./contact.html">Contact</a>
      </nav>

      {window.location.pathname === '/home.html' ? (
        <Home />
      ) : window.location.pathname === '/about.html' ? (
        <About />
      ) : (
        <Contact />
      )}
    </>
  );
}

export default App;
