import React from 'react'
import { useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import authService from '../../features/authAPI.js';
 import { useNavigate } from 'react-router-dom';

function LogoutBtn() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout());
            navigate('/login');
        }
        ).catch((err) => {
            console.log(err);
        })
    }
  return (
    <button className='inline-bock px-6 py-2 duration-200 bg-blue-400 text-white hover:bg-blue-100 rounded-full'
        onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn
