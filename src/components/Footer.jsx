import React from 'react';
import { useDispatch } from 'react-redux';
import { nextPage, prevPage } from '../redux/features/searchSlice';

const Footer = () => {
  const dispatch = useDispatch();

  return (
    <div className='w-full flex justify-center p-3 gap-5'>
      <button 
        onClick={() => dispatch(prevPage())}
        className='px-4 py-2 border-2 border-white rounded-full cursor-pointer active:bg-red-400'>
        Prev
      </button>

      <button 
        onClick={() => dispatch(nextPage())}
        className='px-4 py-2 border-2 border-white rounded-full cursor-pointer active:bg-red-400'>
        Next
      </button>
    </div>
  );
}

export default Footer;