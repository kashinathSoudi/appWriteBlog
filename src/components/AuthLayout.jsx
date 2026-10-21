import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function AuthLayout({ children, authentication = true }) {
    const authStatus = useSelector((state) => state.auth.status)

    if (authStatus !== authentication) {
        return <Navigate to={authentication ? '/login' : '/'} replace />
    }

    return children
}