import React from 'react'
import {Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addCollection, addToast, removeCollection, removeToast } from "../redux/features/collectionSlice";

const CollectionCard = ({item}) => {

    const dispatch = useDispatch()

    const removeFromCollection = () =>{
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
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
                removeFromCollection(item)
                
            }} className='absolute top-2 right-2 p-2  cursor-pointer'>
                <Trash2 className="active:scale-70 transition duration-300 w-10 h-10 text-red-700" />
            </button>
        </div>
    );
}

export default CollectionCard;
