import React, { useState } from 'react';
import styled from 'styled-components';
import { ButtonContainer, ButtonFooter } from '../../../utils/AdminGlobalStyles';
import { useCreateAdmin } from '../../../hooks/useAdmin';
import { toast } from 'react-toastify';
import { InputItem } from '../../../screens/AdminLoginPage';
import { IconButton, InputAdornment } from '@mui/material';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { handleClickShowPassword } from './CreateSalesmanAccount';
import { LoadingButton } from '@mui/lab';

interface Props {
    handleClose: () => void;
}

const CreateAccountWrapper = styled.div`
    padding: 1em;
    color: #414149;
`;

const Heading = styled.h1`
    margin: 0 0 0.5em 0;
    text-transform: uppercase;
    font-family: Oswald, sans-serif;
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: 36px;
    letter-spacing: 1px;
    text-align: left;
    color: #9ba298;
`;

const CreateAccountBtn = styled(LoadingButton)`
    background: #000000 !important;
    border: none !important;
    color: white !important;
    font-family: 'Poppins', sans-serif !important;
    cursor: pointer !important;
    padding: 10px 8px !important;
    font-weight: 600 !important;
    width: 100% !important;
    //box-shadow: 0 1px 4px rgba(0, 0, 0, 0.16);
    border-radius: 4px !important;

    &:hover {
        transition: 0.3s !important;
        box-shadow: 0 4px 4px rgba(0, 0, 0, 0.16) !important;
    }

    &:disabled {
        background: #e1e1e1 !important;
        cursor: not-allowed !important;
        box-shadow: none !important;
    }
`;

const ButtonCont = styled(ButtonContainer)`
    padding: 1rem 0 0 0;
`;

const CreateAdminAccount = (props: Props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const createAdmin = useCreateAdmin();
    const [loadingStatus, setLoadingStatus] = useState(false);
    const resetFields = () => {
        setEmail('');
        setPassword('');
    };

    const handleCreateAdmin = () => {
        setLoadingStatus(true);
        const data = {
            admin: true,
            disabled: false,
            display_name: 'Admin',
            email: email,
            password: password,
            phone_number: null,
            photo_url: null,
            farm_name: null,
        };

        createAdmin.mutateAsync({ addDataAdmin: data }).then(() => {
            toast.success('Created new Admin');
            resetFields();
            setLoadingStatus(false);
            props.handleClose();
        });
    };

    return (
        <CreateAccountWrapper>
            <Heading>Create Account</Heading>

            <InputItem
                val={email}
                setVal={setEmail}
                label={'Enter admin email'}
                type={'email'}
                itemProps={null}
            />

            {/*<CustomTextInput*/}
            {/*    fullWidth*/}
            {/*    label="Enter admin email"*/}
            {/*    type="email"*/}
            {/*    value={email}*/}
            {/*    onChange={(e) => setEmail(e.target.value.trim())}*/}
            {/*/>*/}

            <InputItem
                val={password}
                setVal={setPassword}
                label={'Enter admin password'}
                type={showPassword ? 'text' : 'password'}
                itemProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                onClick={() =>
                                    handleClickShowPassword(showPassword, setShowPassword)
                                }
                                onMouseDown={(e) => e.preventDefault()}
                                edge="end"
                            >
                                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
            />

            {/*<CustomTextInput*/}
            {/*    fullWidth*/}
            {/*    label="Enter admin password"*/}
            {/*    type="password"*/}
            {/*    value={password}*/}
            {/*    onChange={(e) => setPassword(e.target.value.trim())}*/}
            {/*/>*/}

            <ButtonCont>
                <ButtonFooter onClick={() => props.handleClose()}>Cancel</ButtonFooter>
                <CreateAccountBtn
                    disabled={loadingStatus}
                    onClick={() => handleCreateAdmin()}
                >
                    Add Admin
                </CreateAccountBtn>
            </ButtonCont>
        </CreateAccountWrapper>
    );
};

export default CreateAdminAccount;
