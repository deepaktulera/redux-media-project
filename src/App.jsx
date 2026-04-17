import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Collection from './pages/Collection';
  import { ToastContainer, toast } from 'react-toastify';

const App = () => {

  return (
    <div className='relative z-10 min-h-screen w-screen bg-linear-to-t from-blue-300 to-pink-200 pt-5'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
      </Routes>

      <ToastContainer />
    </div>
  );
}

export default App;
