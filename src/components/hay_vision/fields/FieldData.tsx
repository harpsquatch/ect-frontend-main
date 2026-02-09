import styled from 'styled-components';
import { BsThreeDotsVertical } from 'react-icons/bs';
import FIELD_LOCATION from '../../../static/images/field-location.png';

const EditIcon = styled(BsThreeDotsVertical)`
    font-size: 20px;
    border-radius: 8px;
    padding: 5px;
    transition: all ease 200ms;
`;

export const FieldData = [
    {
        title: 'Hay Vision',
        field_name: 'West 40',
        location_image: FIELD_LOCATION,
        field_size: '40 acres',
        edit_icon: <EditIcon />,
    },
    {
        title: 'Hay Vision',
        field_name: 'West 50',
        location_image: FIELD_LOCATION,
        field_size: '50 acres',
        edit_icon: <EditIcon />,
    },
    {
        title: 'Hay Vision',
        field_name: 'West 60',
        location_image: FIELD_LOCATION,
        field_size: '60 acres',
        edit_icon: <EditIcon />,
    },
    {
        title: 'Hay Vision',
        field_name: 'West 70',
        location_image: FIELD_LOCATION,
        field_size: '70 acres',
        edit_icon: <EditIcon />,
    },
];
