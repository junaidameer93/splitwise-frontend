import './App.css';
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';

import authService from './features/authAPI.js';
import { login, logout } from './store/authSlice.js';

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService.getCurrentUser() .then((userData) => {
      //console.log(userData.data.data)
      if (userData) {
        dispatch(login(userData.data));
      } else {
        dispatch(logout())
      }
    })
    .finally(() => setLoading(false))
  }, [dispatch]);

  return !loading ? <Outlet /> : <div>Loading...</div>;
}

export default App;
