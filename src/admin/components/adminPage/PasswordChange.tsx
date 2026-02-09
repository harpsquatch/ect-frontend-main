import React from 'react';
import styled from 'styled-components';

import { MenuItem } from '@mui/material';
import { useAuth } from '../../../context/UserContextProvider';
import { useSelector } from 'react-redux';

const DivWrapper = styled.div`
    width: 350px;
`;

const ChangePassBtn = styled.div`
    background: #000000;
    padding: 8px;
    border: none;
    color: white;
    text-align: center;
    font-family: 'Poppins', sans-serif;
    cursor: pointer;
    font-weight: 500;
    width: 100%;
    border-radius: 4px;
    font-size: 14px;

    &:hover {
        transition: 0.3s;
        box-shadow: 0 4px 4px rgba(0, 0, 0, 0.16);
    }
`;

const Title = styled.h3`
    font-weight: 500;
    font-size: 1em;
    color: #9ba298;
    font-family: 'Oswald', sans-serif;
`;

const Subtitle = styled.p`
    font-family: 'Poppins', sans-serif;
    font-size: 12px;
    color: #636369;
    margin-bottom: 1.5rem;
`;

export const DeleteMenuItem = styled(MenuItem)`
    color: red !important;
    padding: 0.8em !important;

    &:hover {
        background: #ed434314 !important;
    }
`;

const PasswordChange = () => {
    const { resetPassword } = useAuth();

    const userEmail = useSelector(
        (state: { UserEmailReduxState: any }) => state.UserEmailReduxState
    );

    const handlePasswordChange = async () => {
        if (!!userEmail) {
            try {
                await resetPassword(userEmail);
                alert('Password has been reset');
            } catch (err) {
                alert('Error resetting password');
            }
        }
    };

    return (
        <>
            <Title>CHANGE PASSWORD</Title>
            <DivWrapper>
                <Subtitle>
                    Click the button below to receive the change password link in
                    registered email.
                </Subtitle>
                <ChangePassBtn onClick={handlePasswordChange}>Send Link</ChangePassBtn>
            </DivWrapper>
        </>
    );
};

export default PasswordChange;
