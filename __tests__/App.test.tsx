/* eslint-env jest */

/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('../src/navigation/RootNavigator', () => {
  const ReactLib = require('react');
  const { View } = require('react-native');

  return function MockRootNavigator() {
    return ReactLib.createElement(View);
  };
});

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
