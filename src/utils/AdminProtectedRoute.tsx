import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

function AdminProtectedRoute() {
    let path_name = window.location.pathname;

    const userEmail = useSelector(
        (state: { UserEmailReduxState: any }) => state.UserEmailReduxState
    );

    if (path_name === '/dashboard' || path_name === '/profile') {
        if (userEmail) {
            return <Outlet />;
        } else {
            return <Navigate to="/" replace={true} />;
        }
    } else {
        return <Navigate to="/" replace={true} />;
    }
}

export default AdminProtectedRoute;
