import React, { memo, useEffect, useState } from 'react';

import LoginPage from './AdminLoginPage';

import { useAuth } from '../../context/UserContextProvider';
import ForgotPassword from '../components/ForgotPassword';
import ADMIN_DASHBOARD from '../static/images/admin.svg';
import PLANTS from '../static/images/plants.png';
import LOGIN_BACKGROUND from '../static/images/login-bg.png';
import styled from 'styled-components';
import { CustomCard, CustomCardContainer } from '../utils/AdminGlobalStyles';
import LandingPageNavBar from '../components/navbar/LandingPageNavBar';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ContentWrapper = styled.div`
    background-color: transparent;
    overflow-x: hidden;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-areas:
        '. . . . .'
        '. . . right_login right_login'
        'left_login left_login . right_login right_login'
        'left_login left_login . right_login right_login';
`;

const Content = styled.div`
    background-image: url(${LOGIN_BACKGROUND});
    /* Full height */
    height: 100vh;
    padding: 0 5%;
    display: grid;

    /* Center and scale the image nicely */
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden;
`;

const LeftLoginContainer = styled.div`
    grid-area: left_login;
    display: grid;
    align-items: center;

    img {
        width: 500px;
    }
`;

const RightLoginContainer = styled.div`
    grid-area: right_login;
    display: grid;
    justify-content: center;
`;

const LearnMoreBtn = styled.button`
    background-color: black;
    color: #fff;
    font-size: 14px;
    width: 60%;
    padding: 2% 4%;
    border-radius: 4px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: 0.1s;
    font-family: 'Poppins', sans-serif;

    &:hover {
        background-color: transparent;
        color: #171b2c;
        border: 1px solid #171b2c;
    }
`;

const PlantsImage = styled.img`
    position: absolute;
    bottom: 0;
    right: 0;
    z-index: -1;
`;

const LandingPage = memo(function LandingPage() {
    const { user } = useAuth();
    const path_name = window.location.pathname;

    const userEmail = useSelector(
        (state: { UserEmailReduxState: any }) => state.UserEmailReduxState
    );

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [reEnterPassword, setReEnterPassword] = useState('');

    const [hasAccount, setHasAccount] = useState(false);

    const { emailError, passwordError, setEmailError, setPasswordError } = useAuth();

    const clearInputs = () => {
        setEmail('');
        setPassword('');
    };

    const clearErrors = () => {
        setEmailError('');
        setPasswordError('');
    };

    const navigate = useNavigate();

    useEffect(() => {
        if (userEmail) {
            if (path_name === '/') {
                navigate('/dashboard', { replace: true });
            }
        }
    }, [navigate, path_name, user, userEmail]);

    return (
        <div>
            <Content>
                <LandingPageNavBar />
                <ContentWrapper>
                    <LeftLoginContainer>
                        <img src={ADMIN_DASHBOARD} alt="" />
                        <LearnMoreBtn>Go To Owner Registration Screen</LearnMoreBtn>
                    </LeftLoginContainer>
                    <RightLoginContainer>
                        <CustomCard>
                            <CustomCardContainer>
                                {hasAccount ? (
                                    <>
                                        <ForgotPassword
                                            user_email={email}
                                            setEmail={setEmail}
                                            hasAccount={hasAccount}
                                            setHasAccount={setHasAccount}
                                            clearInputs={clearInputs}
                                            clearErrors={clearErrors}
                                        />
                                    </>
                                ) : (
                                    <>
                                        <LoginPage
                                            user_email={email}
                                            setEmail={setEmail}
                                            user_password={password}
                                            setPassword={setPassword}
                                            reEnterPassword={reEnterPassword}
                                            setReEnterPassword={setReEnterPassword}
                                            hasAccount={hasAccount}
                                            setHasAccount={setHasAccount}
                                            emailError={emailError}
                                            setEmailError={setEmailError}
                                            passwordError={passwordError}
                                            setPasswordError={setPasswordError}
                                            clearInputs={clearInputs}
                                            clearErrors={clearErrors}
                                        />
                                    </>
                                )}
                            </CustomCardContainer>
                        </CustomCard>
                    </RightLoginContainer>
                </ContentWrapper>

                <PlantsImage width={'245px'} src={PLANTS} alt="" />
            </Content>
        </div>
    );
});

export default LandingPage;
