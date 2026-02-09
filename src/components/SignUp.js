import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import ENERGY_CURVE from '../static/images/energy-curve.svg';
import { setLoading } from '../states/actions';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

const SignUpPageWrapper = styled.div`
    background-color: transparent;
    overflow-x: hidden;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-areas:
        '. . . . .'
        'left_login left_login . right_login right_login'
        'left_login left_login . right_login right_login'
        'left_login left_login . right_login right_login';
`;

const Heading = styled.h3`
    padding: 1% 0;
`;

const HRLine = styled.hr`
    color: #f4f4f4;
`;

const CardFooter = styled.p`
    font-size: 10px;
    padding: 4% 0;
    text-align: center;
`;

const SignUp = (props) => {
    const { createUser } = useUserContext();

    const {
        email,
        setEmail,
        password,
        setPassword,
        reEnterPassword,
        setReEnterPassword,
        hasAccount,
        setHasAccount,

        setEmailError,

        setPasswordError,

        clearInputs,
        clearErrors,
    } = props;

    const dispatch = useDispatch();
    let history = useNavigate();

    function handleSignUp(email, password) {
        clearErrors();

        if (password === reEnterPassword) {
            createUser(email, password)
                .then((userCredential) => {
                    // updateProfile(auth.currentUser, {
                    //     displayName: name,
                    // })
                    dispatch(setLoading(true));
                    history('/dashboard', { push: true });
                })
                .catch((err) => {
                    switch (err.code) {
                        case 'auth/email-already-in-use':
                        case 'auth/invalid-email':
                            setEmailError(err.message);
                            console.log(err.message);
                            break;
                        case 'auth/weak-password':
                            setPasswordError(err.message);
                            console.log(err.message);
                            break;
                        default:
                            console.log(err.message);
                            break;
                    }
                })
                .finally(() => setLoading(false));
        } else {
            toast("Password didn't match!", {
                position: 'top-center',
                autoClose: 5000,
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
            setPasswordError("Password didn't match!");
        }
    }

    return (
        <SignUpPageWrapper>
            <div className="left-login-container">
                <img src={ENERGY_CURVE} alt="" />

                <button className="login-logo-btn">Learn More</button>
            </div>
            <div className="right-login-container">
                <div className="card">
                    <div className="card-container">
                        <Heading>Sign Up</Heading>

                        <input
                            type="text"
                            placeholder="Enter email"
                            autoFocus
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <br />
                        <input
                            type="password"
                            placeholder="Enter password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <br />
                        <input
                            type="password"
                            placeholder="Re-Enter password"
                            required
                            value={reEnterPassword}
                            onChange={(e) => setReEnterPassword(e.target.value)}
                        />

                        <div className="login-btn-container">
                            <button
                                className="btn-card-footer"
                                style={{
                                    width: '100%',
                                    textDecoration: 'underline',
                                    fontWeight: 600,
                                }}
                                onClick={() => {
                                    setHasAccount(!hasAccount);
                                    clearInputs();
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                className="login-btn"
                                onClick={() => handleSignUp(email, password)}
                            >
                                Sign Up
                            </button>
                        </div>

                        <HRLine />
                        <CardFooter>
                            {/* <Link to="/">Already a member? <span>Login</span></Link> */}
                            <button
                                className="btn-card-footer"
                                onClick={() => {
                                    setHasAccount(!hasAccount);
                                    clearInputs();
                                }}
                            >
                                Already a member?{' '}
                                <span
                                    style={{
                                        textDecoration: 'underline',
                                        fontWeight: 600,
                                    }}
                                >
                                    Login
                                </span>
                            </button>
                        </CardFooter>
                    </div>
                </div>
            </div>
        </SignUpPageWrapper>
    );
};

export default SignUp;
