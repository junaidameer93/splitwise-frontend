import React, { useState } from 'react'
import { Link , useNavigate} from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useDispatch } from "react-redux"
import { login as authLogin } from '../store/authSlice.js'  
import Button from './Button.jsx'
import Input from './Input.jsx'
import authService from "../features/authAPI.js"


function Register() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const pwdStrength = (password) => {
        setError(""); // Clear any previous error
    
        const errors = [];
    
        if (password.length < 6) {
            errors.push("at least 6 characters long");
        }
        if (!/[A-Z]/.test(password)) {
            errors.push("one uppercase letter");
        }
        if (!/[a-z]/.test(password)) {
            errors.push("one lowercase letter");
        }
        if (!/[0-9]/.test(password)) {
            errors.push("one number");
        }
        if (!/[!@#$%^&*]/.test(password)) {
            errors.push("one special character (!@#$%^&*)");
        }
    
        if (errors.length > 0) {
            setError("Password must contain " + errors.join(", "));
        } else {
            setError(""); // Password is strong
        }
    };



    const handleRegister = async (data) => {
        setError("")
        setLoading(true)
        //console.log(data)
        try {
            const {fullname, username,email, password} = data;
            const createdUser = await authService.createAccount(fullname, username, email, password)
            console.log('Created user response:', createdUser);
            
            // Handle the response properly - login returns the user data
            if (createdUser && createdUser.data) {
                const userData = await authService.getCurrentUser()
                console.log('Current user data:', userData);
                if (userData && userData.data) {
                    dispatch(authLogin(userData.data));
                    navigate("/dashboard")
                } else {
                    setError("Failed to retrieve user data after registration");
                }
            } else {
                setError("Registration completed but failed to login");
            }
        } catch (error) {
            console.error('Registration error:', error);
            setError(error.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false)
        }
    }

  return (
    <div className='flex items-center justify-center w-full h-screen'>
        
        <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-1">Welcome to MyApp</h2>

            <h2 className="text-blue-400 text-center text-2xl font-bold leading-tight mb-1 mt-4">
                Create your account
            </h2>
            
            {error && <p className="text-red-600 text-center">{error}</p>}
            <form onSubmit={handleSubmit(handleRegister)} className='mt-1'>
                <div className='space-y-5'>
                    <Input
                        label="Full Name: "
                        type="text"
                        placeholder="Enter your full name"
                        {...register("fullname", {
                            required: true,
                        })}
                    />

                    <Input
                        label="User Name: "
                        type="text"
                        placeholder="Enter your username"
                        {...register("username", {
                            required: true,
                        })}
                    />

                    <Input
                        label="Email: "
                        placeholder="Enter your email"
                        type="email"
                        {...register("email", {
                            required: true,
                            validate: {
                                matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address",
                            }
                        })}
                    />
                    <Input
                        label="Password: "
                        type="password"
                        placeholder="Enter your password"
                        onKeyUp={e =>  pwdStrength(e.target.value)}

                        {...register("password", {
                            required: true,
                        })}
                    />
                    <Button type="submit" className="w-full" disabled={loading || error}>
                        {loading ? "Registering..." : "Sign Up"}
                    </Button>

                    <p className="mt-2 text-center text-base text-black/60">
                         Already have an account?&nbsp;
                        <Link to="/login" className="font-medium text-primary transition-all duration-200 hover:underline" >
                            Login
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Register
