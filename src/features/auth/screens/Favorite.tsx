import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import FavoriteHeader from '../components/FavoriteHeader';
import FavoriteItemList from '../components/FavoriteItemList';
import { SafeAreaView } from 'react-native-safe-area-context';
import TabSwitch from '../components/TabSwitch';

const Favorite = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <FavoriteHeader />
        <TabSwitch tabs={['商品', '検索条件']} />
        <FavoriteItemList />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    borderWidth: 1,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
    borderWidth: 1,
  },
  tabActive: {
    alignItems: 'center',
    marginRight: 32,
  },
  tabActiveText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#666',
    marginTop: 4,
  },
  tabInactive: {
    alignItems: 'center',
  },
  tabInactiveText: {
    fontSize: 18,
    color: '#bbb',
    fontWeight: 'bold',
  },
});

export default Favorite;
