import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type TabSwitchProps = {
  tabs: string[];
  onTabChange?: (activeIndex: number) => void;
};

const TabSwitch: React.FC<TabSwitchProps> = ({ tabs, onTabChange }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    onTabChange?.(index);
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab, idx) => (
        <TouchableOpacity
          key={tab}
          onPress={() => handleTabClick(idx)}
          style={styles.tabButton}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeIndex === idx ? styles.activeText : styles.inactiveText,
            ]}
          >
            {tab}
          </Text>
          {activeIndex === idx && <View style={styles.dotUnderline} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
  },
  tabButton: {
    flex: 1,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  tabText: {
    fontSize: 16,
  },
  activeText: {
    fontWeight: 'bold',
    color: '#222',
  },
  inactiveText: {
    fontWeight: 'normal',
    color: '#888',
  },
  dotUnderline: {
    marginTop: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#222',
    alignSelf: 'center',
  },
});

export default TabSwitch;
