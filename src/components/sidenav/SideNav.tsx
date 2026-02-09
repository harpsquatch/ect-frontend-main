import React, { memo } from 'react';
import styled from 'styled-components';
import ECT_VISION from '../../static/images/logo.svg';
import ECT_ADMIN from '../../static/images/logo-admin.svg';

import { SideNavData } from './SideNavData';
import { NavLink, useNavigate } from 'react-router-dom';
import { dummy } from '../screens/Profile';
import { ReactComponent as VISION_MODULES_ICON } from '../../static/icons/vision_dark.svg';
import { selectedUser, userObject } from '../../states/selectors';
import { setSelectedUser } from '../../states/actions';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { useDispatch } from 'react-redux';
import { useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import { useGetAccountDetails } from '../hooks/useAccounts';

const SideNavWrapper = styled.div`
    grid-area: side-nav;
    background-color: #fafafa;
    display: grid;
    height: 100vh;
    overflow-y: hidden;
    grid-template-columns: 1fr;
    grid-template-rows: 15% 70% 15%;
    grid-template-areas: 'left_header';
    border-right: 1px solid #e5e5e5;
`;

const LogoWrapper = styled.div`
    display: grid;
    align-content: center;
    justify-content: center;
`;

const NavMenu = styled.nav`
    flex: 0;
    text-align: start;
    transition: 0.1s;
`;

const SideNavUl = styled.ul`
    padding: 0;
`;

const NavList = styled(NavLink)`
    list-style: none;
    text-decoration: none;
    color: black;
    padding: 16px 0;
    display: inline-flex;
    font-weight: 500;
    margin: 0 0;
    font-size: 12px;
    cursor: pointer;
    position: relative;
    align-content: center;
    align-items: center;
    width: 100%;
    transition: 0.1s;

    &:hover {
        //color: #5ea73c;
        background: #f4f4f4;
        cursor: pointer;
        font-weight: 600;
        transition: 0.1s;
    }
`;

const Icon = styled.span`
    margin-right: 20px;
    margin-left: 20px;
`;

const MenuTitle = styled.span`
    margin: 0;
`;

const MenuHeader = styled.p`
    font-family: 'Oswald', sans-serif;
    margin-left: 20px;
    color: #99a095;
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 2px;
    margin-top: 1em;
`;

const ProfileWrapper = styled.div`
    display: grid;
    grid-template-columns: 1fr 2fr;
    grid-template-rows: auto;
    grid-template-areas: 'profile_icon profile_name';
    justify-content: left;
    align-content: center;
    border-top: 1px solid #e5e5e5;
    font-family: 'Oswald', sans-serif;
`;

const ImageWrapper = styled.div`
    width: 100%;
    //padding: 4px;
    position: relative;
    display: grid;
    grid-area: profile_icon;
    justify-content: end;
`;

const ImgContent = styled.div`
    width: max-content;
    padding: 4px;

    & > img {
        border-radius: 50px;
    }
`;

const ProfileTitleWrapper = styled.div`
    margin: 2% 0 0 10%;
    cursor: pointer;
`;

const ProfileTitle = styled.h3`
    font-weight: 600;
    padding: 0;
    margin: 0;
    color: #4b4b4b;
    grid-area: profile_name;
`;

const ProfileSubtitle = styled.p`
    font-weight: 500;
    font-family: 'Poppins', sans-serif !important;
    color: #7d7d7d;
    padding: 0;
    margin: 0;
    grid-area: profile_subname;

    &:hover {
        color: #4b4b4b;
    }
`;

const BackArrow = styled(RiArrowLeftSLine)`
    font-size: 2em;
    padding: 0.2em;
    //border: 1px solid white;
    //border-radius: 50%;
    position: absolute;
    left: 10px;

    &:hover {
        border-radius: 50%;
        border: 1px solid #e5e5e5;
        background-color: #fcfcfc;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        cursor: pointer;
    }
`;

const LogoContainer = styled.div`
    //grid-area: left_header;
    display: flex;
    /*align-content: center;*/
    align-items: center;
    justify-content: space-around;
    //padding: 2em 0;
    gap: 0.5em;
    margin: 0 1em;
    width: 100%;
`;

const ProfileSection = () => {
    const { data: user } = useGetAccountDetails();
    let navigate = useNavigate();

    return (
        <ProfileWrapper>
            <ImageWrapper>
                <ImgContent>
                    <img width={48} src={dummy} alt="logo" />
                </ImgContent>
            </ImageWrapper>

            <ProfileTitleWrapper onClick={() => navigate('/profile')}>
                <ProfileTitle>{user?.display_name}</ProfileTitle>
                <ProfileSubtitle>
                    My Profile <strong>&gt;</strong>
                </ProfileSubtitle>
            </ProfileTitleWrapper>
        </ProfileWrapper>
    );
};

const SideNav = memo(function SideNav() {
    let navigate = useNavigate();

    // const searchParams = window.location.search;
    // const params = new URLSearchParams(searchParams);
    //
    // const check_admin = params.get('user');
    // const data = params.get('data');

    const { data: user } = useGetAccountDetails();
    const dispatch = useDispatch();

    const selectedAcc = selectedUser();

    const queryClient = useQueryClient();

    return (
        <SideNavWrapper>
            <LogoWrapper>
                {selectedAcc ? (
                    <LogoContainer>
                        <BackArrow
                            onClick={() => {
                                navigate('/admin-dashboard');
                                dispatch(setSelectedUser(null));

                                queryClient.invalidateQueries().then(() => {
                                    toast.success('Account Changed');
                                });
                            }}
                        />
                        <img width={140} src={ECT_ADMIN} alt="logo" />
                    </LogoContainer>
                ) : (
                    <img width={150} src={ECT_VISION} alt="logo" />
                )}
            </LogoWrapper>

            <NavMenu>
                <MenuHeader>MENU</MenuHeader>
                <SideNavUl>
                    {SideNavData.map((value, index) => {
                        return (
                            <NavList
                                key={index}
                                id={
                                    window.location.pathname.includes(value.link[0]) ||
                                    window.location.pathname.includes(value.link[1])
                                        ? 'active'
                                        : ''
                                }
                                to={value.link[0]}
                            >
                                <Icon>{value.icon}</Icon>
                                <MenuTitle>{value.title}</MenuTitle>
                            </NavList>
                        );
                    })}
                </SideNavUl>

                {user?.admin && (
                    <>
                        <MenuHeader>GO TO</MenuHeader>
                        <SideNavUl>
                            <NavList
                                key={'index'}
                                id={
                                    window.location.pathname.includes('/admin-dashboard')
                                        ? 'active'
                                        : ''
                                }
                                to={'/admin-dashboard'}
                            >
                                <Icon>
                                    <VISION_MODULES_ICON
                                        width="24px"
                                        className={'active_color'}
                                    />
                                </Icon>
                                <MenuTitle>Admin Vision</MenuTitle>
                            </NavList>
                        </SideNavUl>
                    </>
                )}
            </NavMenu>

            <ProfileSection />
        </SideNavWrapper>
    );
});

export default SideNav;
