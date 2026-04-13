import React, { useEffect } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

/**
 * Decorative dots that float around the screen
 * Used as background decoration in auth screens
 */
function DecorativeDots() {
  const positions = [
    { initialX: 50, initialY: 100, color: '#B8A3FF', delay: 0 },      // Purple
    { initialX: 280, initialY: 150, color: '#FFB3D9', delay: 300 },   // Pink
    { initialX: 100, initialY: 350, color: '#FFE680', delay: 600 },   // Yellow
    { initialX: 320, initialY: 300, color: '#A8E6CF', delay: 900 },   // Green
  ];

  return (
    <View style={styles.container}>
      {positions.map((pos, idx) => (
        <DotItem key={idx} {...pos} />
      ))}
    </View>
  );
}

function DotItem({ initialX, initialY, color, delay }) {
  const opacityAnim = new Animated.Value(0.3);

  useEffect(() => {
    // Floating opacity animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0.7,
          duration: 2000,
          useNativeDriver: true,
          delay,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.3,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          left: initialX,
          top: initialY,
          backgroundColor: color,
          opacity: opacityAnim,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  dot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});

export default DecorativeDots;
