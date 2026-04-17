import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveTab } from '../redux/features/searchSlice';

const Tabs = () => {

    const tabs = ['photos', 'videos']

    const dispach = useDispatch()
    const select = useSelector((state) => state.search.activeTab)

    function activeTab(elem) {
        dispach(setActiveTab(elem))
    }

    return (
        <div className='flex w-full justify-center py-5 gap-4'>
            {tabs.map((elem, idx) => {
                return (
                    <button
                        className={`${(select == elem ? 'bg-pink-400 backdrop-blur-2xl shadow-3xl' : 'backdrop-blur-2xl shadow-3xl')} capitalize border-2 border-white p-2 rounded-full shadow-2xl cursor-pointer`}
                        key={idx}
                        onClick={() => {
                            activeTab(elem);
                        }}
                    > {elem}
                    </button>
                )
            })}
        </div>
    );
}

export default Tabs;
