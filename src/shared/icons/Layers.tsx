import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';
import { IconProps } from 'shared/types/IconProps';

export const Layers = ({ size = 24, color = '#000' }: IconProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <G clipPath="url(#clip0_0_98)">
        <Path
          opacity="0.2"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M23.0592 17L12 10.856L0.940918 17L12 23.144L23.0592 17Z"
          fill={color}
        />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M23.0592 12L12 5.85608L0.940918 12L12 18.144L23.0592 12Z"
          fill={color}
        />
        <Path
          opacity="0.2"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M23.0592 7.00004L12 0.856079L0.940918 7.00004L12 13.144L23.0592 7.00004Z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_0_98">
          <Rect width="24" height="24" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
