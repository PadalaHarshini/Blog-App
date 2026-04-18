import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { userAuth } from '../stores/userAuth';
import {  useNavigate } from 'react-router';


function Login() {
    const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();
  const login=userAuth(state=>state.login)
  const isAuthenticated=userAuth(state=>state.isAuthenticated)
  const currentuser=userAuth(state=>state.currentuser)
  const navigate=useNavigate()
  // console.log(isAuthenticated)
  const onUserLogin=async(userCredObj)=>{
    await login(userCredObj)
    //  console.log(isAuthenticated)

  }
  useEffect(()=>{
    if(isAuthenticated && currentuser)
    {
if(currentuser.role==="USER")
{
  navigate('/userprofile')

}
if(currentuser.role==="AUTHOR")
{
  navigate('/authorprofile')
}
    }
  },[isAuthenticated,currentuser,navigate])

  const onSubmit = (data) => {
   onUserLogin(data)
  };

  return (
    <div className='min-h-screen flex
    items-center justify-center bg-pink-100' >


    <form onSubmit={handleSubmit(onSubmit)}
    className=' bg-white p-10 rounded-lg'
    >
            <h1 className='text-3xl text-center font-bold text-pink-700 '>Login here📖</h1>
        <div className='flex items-center gap-4 mt-5 mb-5'>
        <span className='font-medium text-gray-700'>select role</span>
       <input type="radio" value="USER" {...register("role",{required:true})}/> User
<input type="radio" value="AUTHOR" {...register("role",{required:true})}/> Author
<input type="radio" value="ADMIN" {...register("role",{required:true})}/> Admin
        </div>
        
        <input type='email' {...register("email", { required: true })}
        placeholder="email" className='w-full p-2 mb-3 bg-gray-200 rounded'/>

        <input type='password' {...register("password", { required: true })}
        placeholder="password" className='w-full p-2 mb-3 bg-gray-200 rounded'/>

      <button className='bg-cyan-400 text-white px-6 py-2 rounded w-full'>Login</button>
    </form>
    </div>
   
    
  );
}
  

export default Login
