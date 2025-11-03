import { Platform, TextStyle } from 'react-native';
import { s } from './Scale';

export type TFontWeight = 'black' | 'bold' | 'light' | 'thin' | 'regular';

type TFontCombined = TFontWeight;

const capitalize = (str: string) => {
  if (!str) {
    return '';
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const FontWeight: Record<TFontWeight, TextStyle> = {
  black: { fontWeight: '900' },
  bold: { fontWeight: '700' },
  regular: { fontWeight: '400' },
  light: { fontWeight: '300' },
  thin: { fontWeight: '100' },
};

const Fonts = (...styles: (TFontCombined | TextStyle | 'italic' | '')[]) => {
  let resultStyle: TextStyle = {
    fontFamily: 'Roboto-Regular',
    fontSize: s(12),
  };

  styles.forEach(style => {
    if (typeof style === 'string') {
      switch (style) {
        case 'black':
        case 'regular':
        case 'bold': {
          resultStyle = {
            ...resultStyle,
            fontFamily: `Roboto-${capitalize(style)}`,
            ...(Platform.OS === 'ios' && FontWeight[style]),
          };
          break;
        }
        case 'italic': {
          resultStyle = {
            ...resultStyle,
            fontFamily:
              resultStyle.fontFamily?.split('-')[1] === 'Regular'
                ? 'Roboto-Italic'
                : `${resultStyle.fontFamily}Italic`,
          };
          break;
        }
        case '':
          break;
        default:
          console.warn(`Unknown style string: ${style}`);
          break;
      }
    } else if (typeof style === 'object') {
      resultStyle = { ...resultStyle, ...style };
    } else {
      console.warn(`Unknown style: ${style}`);
    }
  });

  return resultStyle;
};

export default Fonts;
