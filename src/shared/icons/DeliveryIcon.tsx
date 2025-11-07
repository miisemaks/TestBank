import React from 'react';
import { Path, Svg } from 'react-native-svg';
import { IconProps } from 'shared/types/IconProps';

export const DeliveryIcon = ({ size = 24, color = '#000' }: IconProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 10 10" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.33333 1.66667H6.66667V0H3.33333V1.66667ZM2.5 2.5V0.833333H0.833332V10H9.16667V0.833333H7.5V2.5H2.5Z"
        fill={color}
      />
    </Svg>
  );
};
