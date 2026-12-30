import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = async () => {
        try {
            await authService.logout()
            dispatch(logout())
        } catch (error) {
            console.error('Logout failed:', error)
        }
    }
    return (
        <button
            className="inline-block px-3.5 py-2 rounded-lg border border-sage-muted text-ink text-xs font-medium uppercase tracking-[0.14em] hover:border-terracotta hover:text-terracotta transition-colors duration-200 cursor-pointer"
            onClick={logoutHandler}
        >
            Logout
        </button>
    )
}

export default LogoutBtn
