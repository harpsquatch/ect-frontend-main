import React, { createContext, useContext, useState } from 'react';
import { UserContextType } from '../admin/@types/user';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { setUserEmail, setUserObject } from '../states/actions';
import { fastapiLogin } from '../services/fastapiAuth';

export const UserContext = createContext<UserContextType | null>(null);

export const useAuth = () => {
    return useContext(UserContext) as UserContextType;
};

// React 18 needs this manually defined
interface Props {
    children: React.ReactNode;
}

const UserContextProvider: React.FC<Props> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    const dispatch = useDispatch();

    const clearAllState = () => {
        setError('');
        setEmailError('');
        setPasswordError('');
        dispatch(setUserObject(null));
        localStorage.removeItem('access_token');
    };

    const createUser = async (email: string, password: string) => {
        setLoading(true);
        try {
            // You can implement user registration here
            toast.success('User created successfully!');
            return { user: { email } };
        } catch (error) {
            toast.error('Failed to create user');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const loginUser = async (email: string, password: string) => {
        setLoading(true);
        try {
            const data = await fastapiLogin(email, password);
            localStorage.setItem('access_token', data.access_token);
            setUser({ email });
            dispatch(setUserEmail(email));
            toast.success('Login successful!');
            return data.access_token;
        } catch (error: any) {
            toast.error('Login failed. Check your credentials.');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logoutUser = async () => {
        localStorage.removeItem('access_token');
        setUser(null);
        dispatch(setUserEmail(''));
        dispatch(setUserObject(null));
        toast.success('Logged out successfully!');
    };

    const forgotPassword = async (email: string) => {
        // Implement password reset with backend
        toast.info('Password reset functionality to be implemented');
    };

    const resetPassword = async (email: string) => {
        // Implement password reset with backend
        toast.info('Password reset functionality to be implemented');
    };

    const contextValue: UserContextType | null = {
        user,
        loading,
        error,
        loginUser,
        createUser,
        logoutUser,
        forgotPassword,
        emailError,
        passwordError,
        setEmailError,
        setPasswordError,
        resetPassword,
        setUser,
        clearAllState,
    };
    return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
