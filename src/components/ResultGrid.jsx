import React, { useEffect } from 'react';
import { fetchPhotos, fetchVideos } from '../api/mediaApi';
import { setQuery, setLoading, setError, setResults, nextPage } from '../redux/features/searchSlice';
import { useDispatch, useSelector } from 'react-redux';
import ResultCard from './ResultCard';

const ResultGrid = () => {

    const dispach = useDispatch()
    const { query, activeTab, results, loading, error , next } = useSelector((store) => store.search)


    useEffect(() => {
        const getData = async () => {
            try {
                dispach(setLoading())
                let data = [];

                const searchQuery = query || "photo";

                if (activeTab == 'photos') {
                    data = await fetchPhotos(searchQuery , next)
                }
                if (activeTab == 'videos') {
                    data = await fetchVideos(searchQuery , next)
                }

                dispach(setResults(data));
            }
            catch (err) {
                dispach(setError(err.message))
            }
        }
        getData()
    }, [query, activeTab , next])

    if (error) {
        return <h1>Error</h1>
    }
    if (loading) {
        return <h1>Loading...</h1>
    }

    return (
        <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-between items-center h-full w-full overflow-y-auto flex-wrap gap-6 p-10'>
            {results.map((item) => {
                return <div key={item.id}>
                    <a href={item.url} target='_blank'><ResultCard item={item} /></a>
                </div>
            })}
        </div>
    );
}

export default ResultGrid;
