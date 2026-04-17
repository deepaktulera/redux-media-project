import React, { useState } from 'react';
import { Heart , House  } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';
import { Link } from 'react-router-dom';

const SearchBar = () => {

  const dispach = useDispatch()

  const [text, settext] = useState('');

  const submitHandler = (e) => {
    e.preventDefault()
    dispach(setQuery(text))
    settext('')
  }
  return (
    <div className='w-full px-4 flex  gap-4 justify-center items-center'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className=' w-full rounded-full  border-2 border-white backdrop-blur-2xl shadow-2xl flex justify-center gap-2 p-1'>
        <input value={text} onChange={(e) => {
          settext(e.target.value);

        }} className='w-full text-slate-900 outline-none p-2 sm:p-3 md:p-4 lg:p-5 sm' type="text" placeholder='search here ....' required />
        <button className='active:scale-95 hover:text-black border-2 px-3 text-[0.8em] border-white rounded-full'>Search</button>
      </form>
      <Link to='/'><House  className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:w-8 lg:w-10 lg:h-10 stroke-2 text-white " /></Link>
      <Link to='./collection'><Heart className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 fill-red-500 text-red-500" /></Link>
    </div>
  );
}

export default SearchBar;
