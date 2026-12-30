import {useState} from 'react'
import {Link , useNavigate} from 'react-router-dom'
import {login as authlogin} from '../store/authSlice' 
import {Button , Input , Logo} from './index'
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import {useForm} from 'react-hook-form'


function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {register , handleSubmit} = useForm()
    const [error , setError] = useState("")
    const submitLogin = async(data)=>{
        setError('')
        try {
            const session =  await authService.login(data)
            if (session) {
                const userData = await authService.getCurrentUser()
                if(userData){
                    dispatch(authlogin(userData))
                    navigate('/')
                } else {
                    setError('Unable to load your account after signing in.')
                }
            }
        } catch (error) {
            setError(error.message || 'Sign in failed. Please try again.')
        }
    }
    return (
        <div className='flex items-center justify-center w-full py-12 px-4'>
            <div className='mx-auto w-full max-w-lg bg-surface rounded-2xl p-8 sm:p-10 border border-border-warm shadow-sm'>
                <div className="mb-4 flex justify-center">
                    <Logo />
                </div>
                <h2 className="font-serif text-center text-3xl font-semibold leading-tight text-ink">
                    Sign in to your account
                </h2>
                <p className="mt-2 text-center text-sm text-body">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-terracotta transition-all duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
                {error && <p role="alert" className="text-terracotta-dark mt-6 text-center text-sm">{error}</p>}
        <form onSubmit = {handleSubmit(submitLogin)} className='mt-8'>
            <div className='space-y-5'>
            <Input
            label = 'Email : '
            placeholder = "Enter your email"
            type = "email"
            {...register("email",{
                required : true,
                validate : {
                    matchPattern : (value) =>  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                        "Email address must be a valid address",
                }
            })}
            />
            <Input
            label = 'Password : '
            placeholder = 'Enter your password'
            type = 'password'
            {...register("password",{
                required : true
            })}
            />
            <Button
            type = "submit"
            className = "w-full"
            >Sign In </Button>
            </div>
        </form>
            </div>
        </div>
    )
}
export default Login
