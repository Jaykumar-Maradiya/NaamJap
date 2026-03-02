import {Svg, Path, SvgProps} from 'react-native-svg';

export const Profile_Svg = props => (
  <Svg width={30} height={30} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      fill="#ffffff"
      fillRule="evenodd"
      d="M16 9a4 4 0 11-8 0 4 4 0 018 0zm-2 0a2 2 0 11-4 0 2 2 0 014 0z"
      clipRule="evenodd"
    />
    <Path
      fill="#ffffff"
      fillRule="evenodd"
      d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1zM3 12c0 2.09.713 4.014 1.908 5.542A8.986 8.986 0 0112.065 14a8.983 8.983 0 017.092 3.458A9.001 9.001 0 103 12zm9 9a8.963 8.963 0 01-5.672-2.012A6.991 6.991 0 0112.065 16a6.991 6.991 0 015.689 2.92A8.964 8.964 0 0112 21z"
      clipRule="evenodd"
    />
  </Svg>
);

export const BackIcon = () => {
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="#000000">
    <Path d="M19 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H19v-2z" />
  </Svg>;
};
