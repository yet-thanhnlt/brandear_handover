import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingDots from '../../../components/LoadingDots';
import { Icons } from '../../../assets';
import { useNavigation } from '@react-navigation/native';
const SendEmailPassword = () => {
  const navigation = useNavigation();
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('SendEmailPasswordComplete');
    }, 2000);
  }, [navigation]);
  const onPressClose = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressClose}>
          <Image style={styles.icClose} source={Icons.icClose} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>メール送信中</Text>
      </View>
      <LoadingDots style={styles.loading} />
    </SafeAreaView>
  );
};

export default SendEmailPassword;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 28,
  },
  icClose: {
    width: 20,
    height: 20,
  },
  loading: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
  },
});
