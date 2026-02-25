import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route } from 'react-router-dom';

function App() {
  return (
    <>
    <h1> i am app3</h1>
    <BrowserRouter>
    <Routes>
      <Route path="/reg" element={<Reg/>}/>
      <Route path="/h" element={<Home/>}/>
    </Routes>
    </BrowserRouter>
    </>
    
  )
}

export default App;
