import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

function Home() {
  return <h1>Home</h1>;
}

function About() {
  return <h1>About</h1>;
}

function Contact() {
  return <h1>Contact</h1>;
}

function NotFound() {
  return <h1>Page Not Found</h1>
}

function ReactRouter() {
  return (
    <Router>
      <nav
        style={{
          display: 'flex',
          gap: '10px',
        }}
      >
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/home" element={<Home />} />

        {/* <Route path='*' element={<NotFound/>} /> */}
        <Route path='*' element={<Navigate to="/home"/>} />


      </Routes>
    </Router>
  );
}

export default ReactRouter;
