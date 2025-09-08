import React from 'react';
import profile from '../../images/profile.png'

const Header = () => {
    return (
        <header className='flex justify-between items-center p-5  border-b-2 max-w-7xl mx-auto gap-6 '>
            <h1 className='text-4xl font-bold'>Knowledge Cafe</h1>
            <img  src={profile} alt="" />

        </header>
    );
};

export default Header;