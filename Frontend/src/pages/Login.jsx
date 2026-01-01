// /* eslint-disable react-hooks/exhaustive-deps */
// /* eslint-disable no-unused-vars */
// // eslint-disable-next-line no-unused-vars
// import React, {useState, useEffect} from 'react'
// import { useContext } from 'react'
// import { AppContext } from '../context/AppContext'
// import axios from 'axios'
// import { toast } from 'react-toastify'
// import { useNavigate } from 'react-router-dom'

// const Login = () => {

//   const navigate = useNavigate()

//   const {backendUrl, token, setToken} = useContext(AppContext)

//   const [state, setState] = useState('Sign Up')

//   const [email,setEmail] = useState('')
//   const [password,setPassword] = useState('')
//   const [name, setName] = useState('')

//   const onSubmitHandler = async (event) => {
//     event.preventDefault()

//     try {
//       if (state === 'Sign Up') {
//         const {data} = await axios.post(backendUrl + '/api/user/register', {name, email, password})
//         if (data.success) {
//           localStorage.setItem('token', data.token)
//           setToken(data.token)
//         } else{
//           toast.error(data.message)
//         }
//       } else {
//         const {data} = await axios.post(backendUrl + '/api/user/login', {email, password})
//         if (data.success) {
//           localStorage.setItem('token', data.token)
//           setToken(data.token)
//           } else{
//             toast.error(data.message)
//           }
//       }
//     } catch (error) {
//       toast.error(error.message)
//       console.error(error)
//     }
//   }

//   useEffect(() => {
//     if (token) {
//       navigate('/')
//     }
//   },[token])

//   return (
//     <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
//       <div className='flex flex-col gap-4 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 shadow-lg'>
//         <p className='text-2xl font-semibold'>{state === 'Sign Up' ? "Create Account" : 'Login'}</p>
//         <p>Please {state === 'Sign Up' ? "sign up" : 'log in'} to book apointment</p>
//         {
//           state === "Sign Up" && <div className='w-full'>
//           <p>Full Name</p>
//           <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" onChange={(e) => setName(e.target.value)} value={name} required/>
//         </div>
//         }
//         <div className='w-full'>
//           <p>Email</p>
//           <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" onChange={(e) => setEmail(e.target.value)} value={email} required/>
//         </div>
//         <div className='w-full'>
//           <p>Password</p>
//           <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" onChange={(e) => setPassword(e.target.value)} value={password} required/>
//         </div>
//         <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base'>{state === 'Sign Up' ? "Create Account" : 'Login'}</button>
//         {
//           state === 'Sign Up'
//           ? <p>Already have an account? <span onClick={()=> setState('Login')} className='text-primary underline cursor-pointer'>Login here</span></p>
//           : <p>Create a new account. <span onClick={()=> setState('Sign Up')} className='text-primary underline cursor-pointer'>Sign up here</span></p>
//         }
//       </div>
//     </form>
//   )
// }

// export default Login













/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const { backendUrl, token, setToken } = useContext(AppContext);

  const [mode, setMode] = useState('login'); // login | register
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let res;

      if (mode === 'register') {
        res = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });
      } else {
        res = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });
      }

      const { data } = res;

      if (data.success) {
        localStorage.setItem('token', data.token);
        setToken(data.token);

        toast.success(
          mode === 'register'
            ? 'Account created successfully'
            : 'Login successful'
        );

        // Clear form
        setName('');
        setEmail('');
        setPassword('');

        navigate('/');
      } else {
        toast.error(data.message || 'Something went wrong');
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Server error. Try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, []);

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-4 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 shadow-lg">

        <p className="text-2xl font-semibold">
          {mode === 'register' ? 'Create Account' : 'Login'}
        </p>

        <p>
          Please {mode === 'register' ? 'sign up' : 'log in'} to book an appointment
        </p>

        {mode === 'register' && (
          <div className="w-full">
            <p>Full Name</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="bg-primary text-white w-full py-2 rounded-md text-base disabled:opacity-60"
        >
          {loading
            ? 'Please wait...'
            : mode === 'register'
            ? 'Create Account'
            : 'Login'}
        </button>

        {mode === 'register' ? (
          <p>
            Already have an account?{' '}
            <span
              onClick={() => setMode('login')}
              className="text-primary underline cursor-pointer"
            >
              Login here
            </span>
          </p>
        ) : (
          <p>
            Create a new account.{' '}
            <span
              onClick={() => setMode('register')}
              className="text-primary underline cursor-pointer"
            >
              Sign up here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
