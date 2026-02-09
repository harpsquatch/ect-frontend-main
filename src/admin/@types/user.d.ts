import React from 'react';

export type UserContextType = {
    user: any | null;
    loading: boolean;
    error: string;

    setEmailError: React.Dispatch<React.SetStateAction<string>>;
    emailError: string;
    setPasswordError: React.Dispatch<React.SetStateAction<string>>;
    passwordError: string;
    setUser: React.Dispatch<React.SetStateAction<any | null>>;

    loginUser: (email: string, password: string) => Promise<string>;
    createUser: (email: string, password: string) => Promise<any>;
    forgotPassword: (email: string) => Promise<void>;
    logoutUser: () => Promise<void>;

    resetPassword: (email: string) => Promise<void>;

    clearAllState: () => void;
};

export interface AccountListProps {
    uid: string;
    disabled: boolean;
    display_name: string;
    email: string;
    email_verified: boolean;
    phone_number: string | null;
    photo_url: string | null;
    account_name: string | null;
    password?: string;
}

export interface AdminListProps extends AccountListProps {
    password?: string;
}
