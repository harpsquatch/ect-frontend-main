import React, { useState } from 'react';
import TONY from '../../static/images/tony.png';
import styled from 'styled-components';
import {
    ButtonContainer,
    ButtonFooter,
    CustomTextInput,
} from '../../utils/AdminGlobalStyles';

const DetailsWrapper = styled.div`
    //padding: 4% 8%;
    display: grid;
    gap: 2em;
    grid-template-columns: 1fr 1fr 1fr;
`;

const Title = styled.h3`
    font-weight: 500;
    font-size: 1.2em;
    color: #9ba298;
    font-family: 'Oswald', sans-serif;
    margin-top: 0;
`;

const EachAccountWrapper = styled.div`
    width: auto;
    display: inline-flex;
    justify-content: space-between;
    align-items: center;
    align-content: center;
    border: 1px solid #fff;
    border-radius: 16px;
    padding: 0 0.5em 0 0;
    transition: all 0.1s ease-in-out;

    & > div {
        display: inline-flex;
        gap: 2em;
        align-items: center;
    }
`;

const ButtonCont = styled(ButtonContainer)`
    padding: 1rem 0.5rem 0 0;
`;

const SaveBtn = styled.div`
    background: #000000;
    padding: 8px;
    border: none;
    color: white;
    font-family: 'Poppins', sans-serif;
    cursor: pointer;
    font-weight: 500;
    width: 100%;
    //box-shadow: 0 1px 4px rgba(0, 0, 0, 0.16);
    border-radius: 4px;

    &:hover {
        transition: 0.3s;
        box-shadow: 0 4px 4px rgba(0, 0, 0, 0.16);
    }
`;

const AdminDetails = () => {
    const [data, setData] = useState([
        {
            id: 1,
            user_icon: `${TONY}`,
            name: 'Joel Smith',
            account_email: 'admin@example.com',
            freeze: false,
            fav: false,
        },
    ]);

    return (
        <>
            <Title>ADMIN DETAILS</Title>

            <DetailsWrapper>
                <div>
                    {data?.map((item, index) => {
                        return (
                            <EachAccountWrapper key={index}>
                                <div>
                                    <span>
                                        <img
                                            style={{ borderRadius: '16px' }}
                                            width="120px"
                                            src={item.user_icon}
                                            alt="user"
                                        />
                                    </span>
                                    <div>
                                        <CustomTextInput
                                            fullWidth
                                            label="Enter name"
                                            type="text"
                                            value={item.name}
                                            // onChange={(e) => setEmail(e.target.value.trim())}
                                        />
                                        <CustomTextInput
                                            fullWidth
                                            label="Enter email"
                                            type="email"
                                            value={item.account_email}
                                            // onChange={(e) => setEmail(e.target.value.trim())}
                                        />
                                    </div>
                                </div>

                                <div></div>
                            </EachAccountWrapper>
                        );
                    })}
                    <ButtonCont>
                        <ButtonFooter>Reset</ButtonFooter>
                        <SaveBtn>Save</SaveBtn>
                    </ButtonCont>
                </div>
            </DetailsWrapper>
        </>
    );
};

export default AdminDetails;
