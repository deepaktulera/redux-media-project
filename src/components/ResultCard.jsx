import React from 'react'
import { Heart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addCollection, addToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {

  const dispatch  = useDispatch()

  const handleAddToCollection = (item) => {
    dispatch (addCollection(item))
    dispatch(addToast())
    
  }
  return (
    <div className='relative w-full h-[300px] object-cover border-amber-100 overflow-hidden rounded-2xl group'>

      {item.type === 'photos' && (
        <img
          className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
          src={item.src}
          alt={item.title}
          loading="lazy"
        />
      )}

      {item.type === 'videos' && (
        <video
          src={item.src}
          className='w-full h-full object-cover'
          muted
          autoPlay
          loop
          loading="lazy"
        />
      )}

      <h2 className='absolute bottom-0 text-white bg-black/60 w-full text-xs text-center capitalize p-2 backdrop-blur-sm'>
        {item.title}
      </h2>
      <button onClick={(e) => {
        e.stopPropagation();  
        e.preventDefault();
        handleAddToCollection(item)
      }} className='absolute top-2 right-2 p-2  cursor-pointer'>
        <Heart className="active:scale-70 transition duration-300 text-transparent w-10 h-10 active:fill-pink-800 fill-pink-400" />
      </button>
    </div>
  )
}

export default ResultCard