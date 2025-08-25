import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Icons } from '../../../assets';

const FavoriteHeader = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>お気に入り</Text>
      <TouchableOpacity style={styles.left} onPress={() => {}}>
        <Image style={styles.icon} source={Icons.icSearch} />
      </TouchableOpacity>
      <View style={styles.right}>
        <TouchableOpacity>
          <Image style={styles.icon} source={Icons.icNoti} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icCart}>
          <Image style={styles.icon} source={Icons.icCart} />
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingTop: 32,
    paddingBottom: 12,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
    flex: 1,
  },
  left: {
    position: 'absolute',
  },
  right: {
    position: 'absolute',
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icCart: {
    marginLeft: 24,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: '#595757',
  },
});

export default FavoriteHeader;
