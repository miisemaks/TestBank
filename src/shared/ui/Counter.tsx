import React from 'react';
import { Path, Svg, Text } from 'react-native-svg';
import { useAppStore } from 'shared/store';
import { colors } from 'shared/styles/colors';

export const Counter = ({
  size = 18,
  value,
}: {
  size?: number;
  value: number;
}) => {
  const { theme_value } = useAppStore();

  return (
    <Svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <Path
        d="M9 0.5C4.30558 0.5 0.5 4.30558 0.5 9C0.5 13.6944 4.30558 17.5 9 17.5C13.6944 17.5 17.5 13.6944 17.5 9C17.5 4.30558 13.6944 0.5 9 0.5Z"
        fill={colors[theme_value].danger}
      />
      <Text
        x="9.5"
        y="10"
        textAnchor="middle"
        alignmentBaseline="middle"
        fontFamily="Inter-Medium"
        fontWeight={500}
        fontSize={value > 10 ? 8 : 12}
        fill={colors[theme_value].foreground}
      >
        {value > 10 ? '10+' : value}
      </Text>
    </Svg>
  );
};
