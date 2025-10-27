import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../container/Container.jsx';
import LogoutBtn from './LogoutBtn.jsx';
import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';



const Header = () => {
  const authStatus = useSelector((state) => state.auth.status);
  console.log("Auth Status: ", authStatus)
  const navigate = useNavigate();
  const location = useLocation();

  const navItems =[
    {name: 'Dashboard', slug: '/dashboard', active: authStatus},
    {name: 'Home', slug: '/', active: true},
    {name: 'About', slug: '/about', active: true},
    {name: 'Api', slug: '/api', active: true},
    {name: 'Login', slug: '/login', active: !authStatus},
    {name: 'Signup', slug: '/register', active: !authStatus},
  ]


  return (
    <header className="w-full bg-white dark:bg-gray-800 shadow">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">MyApp</Link>

        {/* Navigation Links */}
        <Container>
        <nav className="flex items-center space-x-4">
          <ul className='flex ml-auto  space-x-4 p-2'>
          {navItems.map((item) => 
              item.active ? (
                <li key={item.name}>
                  <button
                  onClick={() => navigate(item.slug)}
                  className='inline-bock px-6 py-2 duration-200 bg-blue-400 text-white hover:bg-blue-100 rounded-full'
                  >{item.name}</button>
                </li>
              ) : null
              )}
              {authStatus && (
                <li>
                  <LogoutBtn />
                </li>
              )}
            </ul>
        </nav>

        </Container>
      </div>
    </header>
  );
};

export default Header;
