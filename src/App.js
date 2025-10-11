import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

/* Componentes propios */
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';

function App() {
  return (
    <><Header></Header>
    <About></About>
    <Experience></Experience>
    <Education></Education></>
  );
}

export default App;
