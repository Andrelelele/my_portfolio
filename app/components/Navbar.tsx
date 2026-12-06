import React from 'react';
import Link from 'next/link';

const Navbar = () => {
    return (
        <div>
            <nav className='fixed top-0 w-full flex items-center justify-around py-5 px-24 border-b border-gray700 bg-black'>
                <Link href="/" className='transition duration-300 hover:scale-110 text-gray-300'>
                    André Kutze
                </Link>

                <ul className='flex gap-10 text-lg'>
                    <Link href="/" className='transition duration-300 hover:scale-110 text-gray-300'>
                        Home
                    </Link>

                    <Link href="/about" className='transition duration-300 hover:scale-110 text-gray-300'>
                        Über mich
                    </Link>

                    <Link href="/projects" className='transition duration-300 hover:scale-110 text-gray-300'>
                        Projekte
                    </Link>
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;