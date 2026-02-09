// import { useSwitch } from "@mui/material";
import React, { useState } from 'react';

export default function WorkerSwitch(props) {
    // const { getInputProps, checked, disabled, focusVisible, color } =
    //     useSwitch(props)
    //
    // const stateClasses = {
    //     'Switch-hay-checked': checked,
    //     'Switch-hay-disabled': disabled,
    //     'Switch-hay-focusVisible': focusVisible,
    // }
    //
    // return (
    //     <MainSwitchRoot
    //         style={{ cursor: disabled ? 'not-allowed' : 'pointer',
    //         opacity: disabled ? 0.5 : 1
    //     }}
    //         color={color}
    //         className={clsx(stateClasses)}
    //     >
    //         <SwitchCircle className={clsx(stateClasses)} />
    //         <SwitchController {...getInputProps()} aria-label="Worker Switch" />
    //     </MainSwitchRoot>
    // )

    const LoadingMCQ = () => {
        const [token] = useState(() => {
            let token = window.localStorage.getItem('access-token');
            return token || 'default#-token#';
        });

        return <div>Token is {token}</div>;
    };

    return <></>;
}
