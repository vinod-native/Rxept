/* eslint-env jest */

import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-screens', () => {
  const { View } = require('react-native');

  return {
    Screen: View,
    ScreenContainer: View,
    enableScreens: jest.fn(),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const ReactLib = require('react');
  const insets = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 320, height: 640 };
  const SafeAreaInsetsContext = ReactLib.createContext(insets);
  const SafeAreaFrameContext = ReactLib.createContext(frame);

  return {
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    SafeAreaProvider: ({ children }) => children,
    SafeAreaConsumer: ({ children }) => children(insets),
    SafeAreaView: ({ children }) => children,
    useSafeAreaInsets: () => insets,
    useSafeAreaFrame: () => frame,
    initialWindowMetrics: {
      insets,
      frame,
    },
  };
});
