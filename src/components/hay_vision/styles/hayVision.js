import styled from 'styled-components';
import HAY_VISION from '../../../static/images/hay_vision_new.png';
import BACK_ARROW_OUTLINED from '../../../static/icons/back-arrow-outlined.png';
import USER_GROUP_OUTLINED from '../../../static/icons/users-icon-outlined.png';
import USER_GROUP_FILLED from '../../../static/icons/users-icon-filled.png';
import BACK_ARROW_FILLED from '../../../static/icons/back-arrow-filled.svg';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { Menu, MenuItem } from '@mui/material';
import { MdEdit } from 'react-icons/md';
import { FaRegTrashAlt } from 'react-icons/fa';
import { IoMdArchive } from 'react-icons/io';
import { AiFillForward } from 'react-icons/ai';

export const PausedState = styled.p`
    position: absolute;
    display: inline-flex;
    align-items: center;
    transition: all ease-in-out 0.2s;
    background: #98a3aa;
    border-radius: 50px;
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    padding: 0 1em;
    left: 0.2em;
    z-index: 1;
`;

export const InfoCountWrapper = styled.div`
    position: relative;
    z-index: 1;
    color: #fff;
    background: #5ea73c;
    background: ${(props) => (props.category === 'overdue' ? '#e74c3c' : '#5ea73c')};
    display: flex;
    flex-direction: row;
    align-items: center;
    align-content: center;
    justify-content: left;
    padding: 0;
    margin: 0.2em;
    font-weight: 500;
    border-radius: 100px;
    width: 1.8em;
    height: 1.8em;
    font-size: 12px;
    transition: all ease-in-out 0.3s;

    > p {
        margin: 0;
        padding: 0 0.5em;
        white-space: nowrap;
    }

    > p:nth-child(2) {
        padding: 0 0.5em 0 0;
        visibility: hidden;
        opacity: 0;
    }
`;

export const FieldDetails = styled.div`
    display: inline-flex;
    margin: 0 0 8px 0;
    justify-content: space-between;
    align-items: center;
    align-content: center;
    background-color: #fff;
    padding-top: 5px;

    width: 100%;

    > svg {
        width: 16px;
        border-radius: 0;

        &:hover {
            box-shadow:
                rgba(0, 0, 0, 0.02) 0 1px 3px 0,
                rgba(27, 31, 35, 0.15) 0 0 0 1px;
        }
    }
`;

export const CardItem = styled.div`
    background-color: #fff;
    color: ${(props) => (props.value.active === true ? '#202029' : '#dfdfe5')};
    border: 1px solid #e7eaeb;
    border-radius: 4px;
    box-sizing: border-box;
    cursor: pointer;
    width: min-content;
    height: max-content;
    transition: all ease-in-out 0.2s;

    position: relative;

    pointer-events: ${(props) => (props.value.active === true ? 'auto' : 'none')};

    .field-badges {
        position: absolute;
        display: flex;
        flex-direction: column;
        height: min-content;
    }

    & > .image_wrapper {
        &::before {
            content: '';
            display: ${(props) => (props.value.active === true ? 'none' : 'block')};
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 40px;
            width: 100%;
            background-color: rgba(255, 255, 255, 0.4);
        }
    }

    img {
        width: 200px;
        cursor: ${(props) => (props.value.active === true ? 'pointer' : 'not-allowed')};
    }

    & > ${FieldDetails} > p {
        margin: 0;
        font-size: 12px;
        font-weight: 600;
        padding-left: 10px;
        display: block;
        color: ${(props) => (props.value.active === true ? '#202029' : '#babac0')};
    }

    & > ${FieldDetails} > p > span {
        font-size: 11px;
        font-weight: 600;
        color: ${(props) => (props.value.active === true ? '#9ba298' : '#babac0')};
    }

    &:hover {
        box-shadow:
            rgba(0, 0, 0, 0.1) 0 10px 15px -3px,
            rgba(0, 0, 0, 0.05) 0px 4px 4px -2px;
    }

    &:hover > div > ${InfoCountWrapper} {
        width: 7.6em;
        justify-content: left;
        padding: 0 0.2em;
        transition: all ease-in-out 0.3s;
    }
    &:hover > div > ${InfoCountWrapper} > p {
        visibility: visible;
        transition: opacity ease-in-out 0.4s;
        opacity: 100%;
    }
`;

export const HayVisionContent = styled.div`
    height: 100vh;
    display: grid;
    overflow-y: hidden;
    padding: 0;
    grid-template-columns: 240px 2fr 400px;
    grid-template-rows: auto;
    grid-template-areas:
        'side-nav home-content map-content'
        'side-nav home-content map-content'
        'side-nav home-content map-content';
`;

export const MainContent = styled.div`
    grid-area: home-content;
    background: #ffffff;
`;

export const Content = styled.div`
    width: auto;
    margin: 0 2em;
    grid-column-gap: 4em;
    grid-row-gap: 2em;
    font-family: 'Poppins', sans-serif;
`;

export const HayFieldTitle = styled.div`
    display: flex;
    align-items: center;
    padding: 0 1em;
    margin-bottom: 1em;
    justify-content: space-between;

    > h3,
    > p {
        padding: 0;
        margin: 0;
    }

    > h3 {
        font-family: Oswald, sans-serif;
        font-style: normal;
        font-weight: 600;
        font-size: 14px;
        color: #374630;
        opacity: 0.5;
    }
`;

export const SearchContent = styled.div`
    //width: 100%;
    display: grid;
    justify-content: space-between;
    margin-bottom: 1.5em;
    padding: 0 1em;
    grid-template-columns: 3fr 1fr;
    grid-template-rows: 1fr;
    grid-column-gap: 3em;
    font-family: 'Poppins', sans-serif;
`;

export const ARROW = styled.span`
    color: transparent;
    margin-right: 14px;
    transition: ease-in-out 0.2s;
`;

export const HeadingSection = styled.div`
    width: auto;
    height: 140px;
    margin: 2em 3em;
    box-shadow: rgba(100, 100, 111, 0.3) 0 10px 30px 0;
    padding: 2em;
    border-radius: 10px;
    background-position: center;
    background-image: url(${HAY_VISION});
    background-size: cover;
    background-repeat: no-repeat;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr 1fr;
    align-items: center;
`;

export const HayFieldImages = styled.img`
    width: auto;
    height: 100%;
    transition: 0.4s;
    border-radius: 10px;
    box-shadow: rgba(100, 100, 111, 0.3) 0 10px 30px 0;
`;

HayFieldImages.defaultProps = {
    src: HAY_VISION,
};

export const ComingSoon = styled.img`
    position: absolute;
    top: 50px;
    width: 100%;
    height: auto;
    //z-index: 1000;
    cursor: not-allowed;
`;

export const ItemWrapper = styled.div`
    font-family: 'Oswald', sans-serif;
    font-size: 24px;
    color: #9ba298;
    display: grid;
    justify-content: center;
    transition: 0.2s;
    cursor: pointer;
    border-radius: 14px;
    position: relative;

    &:hover ${HeadingSection} > ${ARROW} {
        color: green;
        transform: translateX(12px);
    }

    &:hover > ${HayFieldImages} {
        -ms-transform: scale(1.03); /* IE 9 */
        -webkit-transform: scale(1.03); /* Safari 3-8 */
        transform: scale(1.03);
    }

    &:hover > ${ComingSoon} {
    }

    &:hover {
        color: #282c34;
        box-shadow:
            rgba(0, 0, 0, 0.02) 0 1px 3px 0,
            rgba(27, 31, 35, 0.15) 0 0 0 1px;
    }
`;

export const EventWrapper = styled.div`
    grid-area: map-content;
    background: #efefef;
    border-left: 1px solid #e5e5e5;
`;

export const BackArrowIcon = styled.div`
    background: url(${BACK_ARROW_OUTLINED}) no-repeat;
    background-size: contain;
    width: 52px;
    height: 52px;
    cursor: pointer;
`;

export const UserGroupIcon = styled.div`
    background: url(${USER_GROUP_OUTLINED}) no-repeat;
    background-size: contain;
    width: 52px;
    height: 52px;
    transition: background ease 600ms;
    cursor: pointer;
    &:hover {
        background: url(${USER_GROUP_FILLED}) no-repeat;
        background-size: contain;
    }
`;

export const BackArrowWrapper = styled.span`
    width: max-content;
    padding-right: 10px;
    border-radius: 50px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: Oswald, sans-serif;
    font-size: 24px;
    color: #fff;
    -webkit-transition: background-image 0.2s ease-in-out;
    transition:
        background-image 0.2s ease-in-out,
        background 0.2s ease-in-out;
    cursor: pointer;
    font-weight: 500;

    &:hover {
        background: rgba(255, 255, 255, 0.32);
    }

    &:hover > ${BackArrowIcon} {
        background-image: url(${BACK_ARROW_FILLED});
        background-repeat: no-repeat;
        background-size: contain;
    }
`;
export const UserGroupWrapper = styled.span`
    width: 100%;
    display: inline-flex;
    justify-content: right;
    align-items: center;
    align-content: center;
    transition: all ease-in-out 0.2s;
    font-weight: 500;
`;

export const SearchInput = styled.input`
    background-color: #f4f4f4;
    border: 1px solid #e5e5e5;
    color: #374630;
    border-radius: 5px;
    padding: 5px 20px;
    width: auto;
    transition: 0.2s ease all;
    font-family: 'Poppins', sans-serif;
`;

export const NameButton = styled.button`
    //color: white;
    border: 1px solid #efefef;
    width: 72px;
    height: 36px;
    border-radius: 8px 0 0 8px;
    cursor: pointer;
    font-weight: 500;
    font-size: 12px;
    transition: 0.2s ease all;
    font-family: 'Poppins', sans-serif;

    &:hover {
        background: #5ea73c;
        color: white;
    }
`;

export const PendingButton = styled(NameButton)`
    color: #333;
    border: 1px solid #efefef;
    border-radius: 0;

    &:hover {
        background: #5ea73c;
        color: white;
    }
`;

export const AcresButton = styled(NameButton)`
    border: 1px solid #efefef;
    border-radius: 0 8px 8px 0;

    &:hover {
        background: #5ea73c;
        color: white;
    }
`;

export const FilterButtons = styled.div`
    display: inline-flex;
    justify-content: right;
`;

export const HRLine = styled.hr`
    background-color: #e7eaeb;
    color: #e7eaeb;
    opacity: 0.2;
    margin: 1em 0;
`;

export const HayFieldCardWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 200px));
    grid-template-rows: auto;
    grid-gap: 2.5em;
    padding: 0 1em 1em 1em;
    overscroll-behavior: contain;
    overflow-y: scroll;
    max-height: calc(100vh - 450px);
    scrollbar-width: none;
    //justify-content: space-between;
    //justify-items: center;
    //align-items: center;
    //width: min-content;
`;

export const EditDots = styled(BsThreeDotsVertical)`
    font-size: 20px;
    border-radius: 8px;
    padding: 0.2em;
    transition: all ease 200ms;
    color: #202029;
    pointer-events: auto;
`;

export const EditMenuItem = styled.div`
    display: inline-flex;
    justify-content: left;
    font-size: 13px;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    width: 100%;
    gap: 0.8em;
`;

export const DeleteMenuItem = styled(MenuItem)`
    color: red !important;

    &:hover {
        background: #ed434314 !important;
    }
`;

export const EditIcon = styled(MdEdit)`
    font-size: 1.1rem !important;
`;

export const ClearIcon = styled(IoMdArchive)`
    font-size: 1.1rem !important;
`;
export const EnableIcon = styled(AiFillForward)`
    font-size: 1.1rem !important;
`;

export const DeleteIcon = styled(FaRegTrashAlt)`
    font-size: 1rem !important;
`;

export const EditMenu = styled(Menu)``;

export const AddButton = styled.button`
    border: none;
    background-color: #fff;
    width: 130px;
    color: #5ea73c;
    padding: 1em 0;
    cursor: pointer;
    border-radius: 5px;
    font-size: 12px;
    font-family: Poppins, sans-serif;
    font-weight: 500;
    transition: all ease-in-out 0.2s;
    display: inline-flex;
    justify-content: center;
    gap: 6px;

    &:hover {
        background-color: rgba(94, 167, 60, 0.07);
    }
`;
