import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Switch,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Register = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [agree, setAgree] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
      >
        <View style={styles.body}>
          {/* Close Icon */}
          <TouchableOpacity
            style={styles.closeIcon}
            onPress={() => navigation.goBack()}
          >
            {/* <Icon name="close" size={28} color="#888" /> */}
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>新規登録</Text>

          {/* LINE Register */}
          <View style={styles.section}>
            <View style={styles.sectionLine} />
            <Text style={styles.sectionTitle}>外部サービスで登録</Text>
            <View style={styles.sectionLine} />
          </View>
          <TouchableOpacity style={styles.lineButton}>
            {/* Replace with LINE SVG if available */}
            {/* <Icon name="chat" size={20} color="#B0B0B0" style={{ marginRight: 8 }} /> */}
            <Text style={styles.lineButtonText}>LINEで登録</Text>
          </TouchableOpacity>

          {/* Email Register */}
          <View style={styles.section}>
            <View style={styles.sectionLine} />
            <Text style={styles.sectionTitle}>メールアドレスで登録</Text>
            <View style={styles.sectionLine} />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="ID・メールアドレス"
              placeholderTextColor="#B0B0B0"
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View style={styles.inputWrapper}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="パスワード"
                placeholderTextColor="#B0B0B0"
                secureTextEntry={!showPass}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                {/* <Icon
              name={showPass ? 'visibility' : 'visibility-off'}
              size={22}
              color="#B0B0B0"
            /> */}
              </TouchableOpacity>
            </View>
          </View>

          {/* Switch */}
          <View style={styles.switchRow}>
            <Switch value={agree} onValueChange={setAgree} />
            <Text style={styles.switchText}>
              値下げや入荷情報などを受け取る
            </Text>
          </View>

          {/* Terms */}
          <Text style={styles.terms}>
            登録には <Text style={styles.link}>利用規約</Text> と{' '}
            <Text style={styles.link}>プライバシーポリシー</Text>{' '}
            への同意が必要となります。
          </Text>

          {/* Register Button */}
          <TouchableOpacity style={styles.registerButton}>
            {/* <Icon name="mail-outline" size={22} color="#fff" style={{ marginRight: 8 }} /> */}
            <Text style={styles.registerButtonText}>
              同意して登録メールを送信
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.section}>
            <View style={styles.sectionLine} />
            <Text style={styles.sectionTitle}>登録がお済みの方は</Text>
            <View style={styles.sectionLine} />
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginButtonText}>ログイン</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
  },
  body: {
    borderWidth: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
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
    color: '#444',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    width: '100%',
    justifyContent: 'center',
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5E5',
    marginHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#A5A5A5',
    fontWeight: 'bold',
  },
  lineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 64,
    marginBottom: 16,
    marginTop: 8,
    width: '100%',
    justifyContent: 'center',
  },
  lineButtonText: {
    fontSize: 16,
    color: '#595757',
    fontWeight: 'bold',
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F5F6FA',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#444',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },

  switchText: {
    marginLeft: 8,
    color: '#B0B0B0',
    fontSize: 14,
  },
  terms: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
    marginBottom: 24,
    marginHorizontal: 24,
    marginTop: 8,
  },
  link: {
    color: '#A5A5A5',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  registerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#595757',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginBottom: 32,
    width: '100%',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#666',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  registerButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  loginButton: {
    backgroundColor: '#F5F6FA',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 64,
    alignItems: 'center',
    width: '100%',
    marginTop: 8,
  },
  loginButtonText: {
    fontSize: 16,
    color: '#595757',
    fontWeight: 'bold',
  },
});

export default Register;
