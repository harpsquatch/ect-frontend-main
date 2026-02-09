import React from 'react';
import styled from 'styled-components';
import NavBar from '../components/navbar/NavBar';
import AdminDetails from '../components/adminPage/AdminDetails';
import PasswordChange from '../components/adminPage/PasswordChange';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { MdNavigateNext } from 'react-icons/md';
import { NavLink } from 'react-router-dom';

const AdminPageWrapper = styled.div`
    background: #ffffff;
    overflow-x: hidden;
    overflow-y: auto;
    height: 100vh;
    display: grid;
    padding: 0 6em;
    grid-template-rows: max-content max-content auto;
`;

const MidContent = styled.div`
    border-radius: 16px;
    transition: 0.3s;
    //display: inline-flex;
    background-color: white;
`;

const LowerContent = styled.div`
    margin: 4rem 0;
    justify-content: end;
    align-content: end;
`;

const NavContent = styled.div`
    width: auto;
    padding: 1em 0;
`;

const BreadcrumbsWrapper = styled(Breadcrumbs)`
    padding: 0;
    margin: 0;
    color: #9ba298;
`;

export const BreadcrumbsLink = styled(NavLink)`
    color: #0075c2;
    text-decoration: none;
    font-family: 'Poppins', sans-serif;
`;

export default function AdminProfile() {
    return (
        <AdminPageWrapper>
            <NavContent>
                <NavBar search_on={false} />
                <BreadcrumbsWrapper
                    separator={<MdNavigateNext fontSize="medium" />}
                    aria-label="breadcrumb"
                >
                    <BreadcrumbsLink to={'/dashboard'}>{'Dashboard'}</BreadcrumbsLink>
                    <p>{'My Profile'}</p>
                </BreadcrumbsWrapper>
            </NavContent>
            <MidContent>
                <AdminDetails />
            </MidContent>
            <LowerContent>
                <PasswordChange />
            </LowerContent>
        </AdminPageWrapper>
    );
}
