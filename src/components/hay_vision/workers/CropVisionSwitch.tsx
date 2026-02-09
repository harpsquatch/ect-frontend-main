import React, { FC } from 'react';
import { SwitchCropVision, SwitchWrapper } from './switchstyle';
import { SwitchProps } from './interfaces';

const CropVisionSwitch: FC<SwitchProps> = (props) => {
    const { hidebutton } = props;

    return (
        <SwitchWrapper style={{ opacity: hidebutton }}>
            <SwitchCropVision
                focusVisibleClassName=".Mui-focusVisible"
                disableRipple
                {...props}
            />
        </SwitchWrapper>
    );
};

export default CropVisionSwitch;
