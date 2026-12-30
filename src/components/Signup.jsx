import {useState} from 'react'
import authservice from '../appwrite/auth'
import {useNavigate,Link} from 'react-router-dom'
import { login } from '../store/authSlice'
import { Button, Input , Logo} from './index'
import { useDispatch } from 'react-redux'
import {  useForm } from 'react-hook-form'
 
function Signup() {
    const navigate = useNavigate()
    const [error , setError] = useState("")
    const dispatch = useDispatch()
    const {register , handleSubmit} = useForm()


    const signup = async(data)=>{
        setError('')
        try {
            await authservice.createAccount(data)
            const userData = await authservice.getCurrentUser()
            if(userData){
                dispatch(login(userData))
                navigate('/')
            } else {
                setError('Your account was created, but could not be signed in.')
            }
        } catch (error) {
            setError(error.message)
        }

    }
    return (
        <div className="flex items-center justify-center w-full py-12 px-4">
            <div className="mx-auto w-full max-w-lg bg-surface rounded-2xl p-8 sm:p-10 border border-border-warm shadow-sm">
                <div className="mb-4 flex justify-center">
                    <Logo />
                </div>
                <h2 className="font-serif text-center text-3xl font-semibold leading-tight text-ink">
                    Sign up to create account
                </h2>
                <p className="mt-2 text-center text-sm text-body">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-terracotta transition-all duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
                {error && <p role="alert" className="text-terracotta-dark mt-6 text-center text-sm">{error}</p>}
                <form onSubmit={handleSubmit(signup)}>
                    <div className='space-y-5'>
                        <Input
                        label="Full Name: "
                        placeholder="Enter your full name"
                        {...register("name", {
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
                                matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                "Email address must be a valid address",
                            }
                        })}
                        />
                        <Input
                        label="Password: "
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: true,})}
                        />
                        <Button type="submit" className="w-full">
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>

    </div>
    )
}

export default Signup