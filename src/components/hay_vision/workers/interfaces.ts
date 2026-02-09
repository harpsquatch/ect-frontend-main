import React from 'react';

export interface SwitchProps {
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    checked: boolean;
    hidebutton?: number;
    disabled?: boolean;
}
