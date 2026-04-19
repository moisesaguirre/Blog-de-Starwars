
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './view/Home/Home';
import Navbar from './components/Navbar/Navbar';
import UserProvider from './context/CharactersContext';
import Description from './view/Home/Description/Description';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Description/:id' element={<Description />} />
        </Routes>
      </BrowserRouter>

    </UserProvider>

  )
}

export default App;
