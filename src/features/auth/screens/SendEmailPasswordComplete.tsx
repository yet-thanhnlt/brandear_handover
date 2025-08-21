import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Icons } from '../../../assets';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const SendEmailPasswordComplete = () => {
  const navigation = useNavigation();
  const onPressClose = () => {
    navigation.goBack();
  };
  const onPressBack = () => {
    navigation.pop(2);
  };
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressClose}>
          <Image style={styles.icClose} source={Icons.icClose} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>送信完了</Text>
      </View>
      <Text style={styles.message}>
        パスワード再設定用のメールを送信しました。
        {'\n'}メールの案内に従いパスワードを再設定してください。
      </Text>
      <TouchableOpacity style={styles.button} onPress={onPressBack}>
        <Text style={styles.buttonText}>戻る</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 28,
  },
  closeIcon: {
    position: 'absolute',
    left: 16,
    top: 16,
    padding: 8,
    zIndex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 24,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: '#595757',
    textAlign: 'center',
    marginTop: 36,
    fontWeight: '500',
    marginHorizontal: 48,
  },
  button: {
    backgroundColor: '#F5F6FA',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 48,
    marginHorizontal: 24,
  },
  buttonText: {
    fontSize: 16,
    color: '#595757',
    fontWeight: 'bold',
  },
  icClose: {
    width: 20,
    height: 20,
  },
});

export default SendEmailPasswordComplete;
