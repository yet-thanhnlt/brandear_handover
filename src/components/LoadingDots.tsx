import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, StyleSheet } from 'react-native';

const DOT_SIZE = 13;
const DOT_SPACING = 8;
const ANIMATION_DURATION = 200;
const DOT_COLORS = ['#D80C18', '#CDE081', '#8A4D31']; // Red, Blue, Yellow
const DOT_IDLE_COLOR = '#D2D2D2';

interface LoadingDotsProps {
  style?: object;
}

const LoadingDots: React.FC<LoadingDotsProps> = ({ style }) => {
  const anim1 = useRef(new Animated.Value(0));
  const anim2 = useRef(new Animated.Value(0));
  const anim3 = useRef(new Animated.Value(0));
  const animations = React.useMemo(
    () => [anim1.current, anim2.current, anim3.current],
    [],
  );
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % 3);
    }, ANIMATION_DURATION * 2);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.timing(animations[active], {
      toValue: -12,
      duration: ANIMATION_DURATION,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(animations[active], {
        toValue: 0,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start();
    });
  }, [active, animations]);

  return (
    <View style={[styles.container, style]}>
      {animations.map((anim, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.dot,
            {
              backgroundColor:
                active === idx ? DOT_COLORS[idx] : DOT_IDLE_COLOR,
              transform: [{ translateY: anim }],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: DOT_SIZE * 2,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: '#333',
    marginHorizontal: DOT_SPACING / 2,
  },
});

export default LoadingDots;
