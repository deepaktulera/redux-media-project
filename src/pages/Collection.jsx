import React from 'react';
import SearchBar from '../components/SearchBar';
import { useSelector } from 'react-redux';
import CollectionCard from '../components/CollectionCard';

const Collection = () => {

    const collection = useSelector((state) => state.collection.items)
    return (
        <div>
            <SearchBar />
            <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-between items-center h-full w-full overflow-y-auto flex-wrap gap-6 p-10'>
                {collection.map((item, idx) => {
                    return <div key={idx}>
                        <CollectionCard item={item} />
                    </div>
                })}
            </div>
        </div>
    );
}

export default Collection;
