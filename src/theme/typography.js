const fontFamilies = {
  regular: 'Lato-Regular',
  medium: 'Lato-Medium',
  semibold: 'Lato-Semibold',
  bold: 'Lato-Bold',
  black: 'Lato-Black',
};

const typography = {
  fontFamilies,
  title: {
    fontFamily: fontFamilies.bold,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  },
  heading: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
  },
  subheading: {
    fontFamily: fontFamilies.semibold,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
  caption: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
  },
};

export default typography;
