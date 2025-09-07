import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import TopRatedBooks from './TopRatedBooks';

function Layout() {
    return (
        <>
            <header style={{ backgroundColor: '#eee', padding: '10px', textAlign: 'center' }}>
                <h2>The Bookstore</h2>
                <nav>
                    <ul style={{ listStyle: 'none', display: 'flex', justifyContent: 'center', gap: '20px' }}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/Books">Books</Link></li>
                        <li><Link to="/top-rated-books">Top Rated Books</Link></li>
                        <li><Link to="/newBook">Add Book</Link></li>
                    </ul>
                </nav>
            </header>


            <main style={{ padding: '20px' }}>
                <Outlet />
            </main>
        </>
    );
}

export default Layout;
