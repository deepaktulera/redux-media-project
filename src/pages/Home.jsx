import React from 'react';
import SearchBar from '../components/SearchBar';
import Tabs from '../components/Tabs';
import ResultGrid from '../components/ResultGrid'
import { useSelector } from 'react-redux';
import Footer from '../components/Footer';

const Home = () => {

    const { query } = useSelector((store) => store.search)
    return (
        <div>
            <SearchBar />
            <div>
                <Tabs />
                <ResultGrid />
            </div>
            <Footer />
        </div>
    );
}

export default Home;
