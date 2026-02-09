import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute() {
    // Check for backend token in localStorage
    const token = localStorage.getItem('access_token');
    
    if (token) {
        return <Outlet />;
    } else {
        return <Navigate to="/" replace={true} />;
    }
}

export default ProtectedRoute;
