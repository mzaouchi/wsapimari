import { Route, Routes } from 'react-router-dom';
import './App.css';
import ListUsers from './Components/ListUsers';
import NavUser from './Components/NavUser';
import Home from './Components/Home';
import Profil from './Components/Profil';

function App() {
  return (
    <div>

      <NavUser/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/ListUsers' element={<ListUsers/>}/>
        <Route path='/Profil/:id' element={<Profil/>}/>
      </Routes>



      {/* <h1>Workshop API</h1>
      <ListUsers/> */}
    </div>
  );
}

export default App;
