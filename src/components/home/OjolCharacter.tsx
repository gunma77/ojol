import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

interface OjolCharacterProps {
  width?: number;
  height?: number;
}

export function OjolCharacter({ width = 220, height = 250 }: OjolCharacterProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 240 260"
      accessible
      accessibilityLabel="Ilustrasi driver ojek online dengan jaket hijau dan helm">
      <Ellipse cx={119} cy={239} rx={91} ry={12} fill="#17382b" opacity={0.14} />
      <Circle cx={62} cy={211} r={25} fill="#24332c" />
      <Circle cx={62} cy={211} r={11} fill="#e9eee9" />
      <Circle cx={179} cy={211} r={25} fill="#24332c" />
      <Circle cx={179} cy={211} r={11} fill="#e9eee9" />
      <Path
        d="m62 211 37-41h42l38 41m-62-41 28 41H62m79-41 22-18 16 59"
        fill="none"
        stroke="#384c42"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={8}
      />
      <Path d="M92 163h50l8 11H96Z" fill="#263238" />
      <Path d="m155 150 23 14-13 22-26-12Z" fill="#177245" />
      <Path d="m151 158 18 10-5 8-18-10Z" fill="#f97316" />
      <Rect x={105} y={113} width={30} height={28} rx={12} fill="#d99665" />
      <Path
        d="M78 142c4-17 18-27 40-27 23 0 37 10 42 27l-10 29H87Z"
        fill="#177245"
        stroke="#ffffff"
        strokeWidth={3}
      />
      <Path
        d="m87 135-24 23 16 13 24-19m56-17 24 23-15 13-25-19"
        fill="#177245"
        stroke="#ffffff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={11}
      />
      <Circle cx={63} cy={159} r={7} fill="#d99665" />
      <Circle cx={178} cy={159} r={7} fill="#d99665" />
      <Path d="m64 158 31 16m82-16-29 16" stroke="#263238" strokeLinecap="round" strokeWidth={5} />
      <Circle cx={117} cy={74} r={34} fill="#d99665" />
      <Path
        d="M82 69c0-31 16-48 38-48 23 0 39 17 39 48l-8 9c-7-8-15-13-29-14-12 0-23 4-33 13Z"
        fill="#177245"
        stroke="#ffffff"
        strokeWidth={3}
      />
      <Path d="M82 68c16-10 49-13 75-2l-3 13c-22-9-49-8-70 3Z" fill="#f97316" />
      <Path d="M102 80h4m23 0h4" stroke="#263238" strokeLinecap="round" strokeWidth={3} />
      <Path
        d="M108 96c6 5 13 5 19 0"
        fill="none"
        stroke="#754832"
        strokeLinecap="round"
        strokeWidth={3}
      />
      <Path d="M87 174h59" stroke="#f97316" strokeLinecap="round" strokeWidth={4} />
      <Circle cx={151} cy={177} r={6} fill="#f2bc44" />
    </Svg>
  );
}
