import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { Icons } from '../../../assets';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const navigation = useNavigation();
  const handleSendMail = () => {
    // TODO: handle send mail logic
    navigation.navigate('SendEmailPassword', { email });
  };
  const onPressClose = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressClose}>
          <Image style={styles.icClose} source={Icons.icClose} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>パスワードの再設定</Text>
      </View>
      <Text style={styles.message}>
        登録済みのメールアドレスへパスワード再設定用のメールを送信します。
      </Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="メールアドレス"
          keyboardType="email-address"
          placeholderTextColor="#A5A5A5"
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <TouchableOpacity style={styles.sendButton} onPress={handleSendMail}>
        <View style={styles.sendButtonContent}>
          <Image source={Icons.icMail} style={styles.icMail} />
          <Text style={styles.sendButtonText}>メールを送信</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.backButton}>
        <Text style={styles.backButtonText}>ログインに戻る</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 24,
  },
  headerTitle: {
    flex: 1,
    color: '#595757',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 28,
  },
  icClose: {
    width: 20,
    height: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
    color: '#595757',
  },
  message: {
    fontSize: 14,
    color: '#595757',
    marginTop: 36,
    fontWeight: '500',
    marginHorizontal: 48,
  },
  inputWrapper: {
    marginTop: 48,
    marginHorizontal: 24,
  },
  input: {
    backgroundColor: '#F5F6FA',
    borderRadius: 16,
    padding: 18,
    fontSize: 16,
  },
  sendButton: {
    flexDirection: 'row',
    backgroundColor: '#D2D2D2',
    marginTop: 48,
    marginHorizontal: 24,
    borderRadius: 16,
    paddingBottom: 6,
    // paddingHorizontal: 64,
  },
  sendButtonContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#595757',
    borderRadius: 12,
  },
  sendButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 12,
    fontWeight: 'bold',
  },
  backButton: {
    marginTop: 12,
    marginHorizontal: 24,
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CCC',
    paddingVertical: 14,
    paddingHorizontal: 64,
  },
  backButtonText: {
    fontSize: 16,
    color: '#888',
    fontWeight: 'bold',
  },
  icMail: {
    width: 20,
    height: 16,
  },
});

export default ResetPassword;
