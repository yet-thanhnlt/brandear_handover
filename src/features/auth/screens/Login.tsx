import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icons } from '../../../assets';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const onPressForgotPass = () => {
    navigation.navigate('LoadingForgotPass');
  };
  const onPressRegister = () => {
    navigation.navigate('Register');
  };
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
      >
        <View style={styles.header}>
          <TouchableOpacity>
            <Image style={styles.icClose} source={Icons.icClose} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ログイン</Text>
        </View>
        <View style={[styles.section, styles.sectionExternalService]}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionLine} />
            <Text style={styles.sectionTitle}>外部サービスでログイン</Text>
            <View style={styles.sectionLine} />
          </View>
          <TouchableOpacity style={styles.lineButton}>
            <Image source={Icons.icLine} style={styles.icLine} />
            <Text style={styles.lineButtonText}>LINEでログイン</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionLine} />
            <Text style={styles.sectionTitle}>
              ID・メールアドレスでログイン
            </Text>
            <View style={styles.sectionLine} />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="ID・メールアドレス"
              placeholderTextColor="#A5A5A5"
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="パスワード"
              placeholderTextColor="#A5A5A5"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.showBtnInInput}
            >
              <Image
                style={styles.icShowPassword}
                source={Icons.icShowPassword}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={onPressForgotPass}>
            <Text style={styles.forgotText}>パスワードをお忘れですか？</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.loginButton}>
            <View style={styles.loginButtonContent}>
              <Image source={Icons.icLogin} style={styles.icLogin} />
              <Text style={styles.loginButtonText}>ログイン</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionLine} />
            <Text style={styles.sectionTitle}>初めてご利用の方は</Text>
            <View style={styles.sectionLine} />
          </View>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={onPressRegister}
          >
            <Text style={styles.registerButtonText}>新規登録</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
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
  section: {
    paddingHorizontal: 24,
    marginBottom: 48,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    color: '#A5A5A5',
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#D2D2D2',
  },
  lineButton: {
    flexDirection: 'row',
    marginTop: 24,
    backgroundColor: '#F2F3F7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#595757',
  },
  inputWrapper: {
    position: 'relative',
    marginTop: 24,
  },
  input: {
    backgroundColor: '#F2F3F7',
    borderRadius: 12,
    padding: 18,
    fontSize: 16,
    color: '#222',
  },
  showBtnInInput: {
    position: 'absolute',
    right: 18,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    height: '100%',
  },
  forgotText: {
    color: '#aaa',
    fontWeight: 'bold',
    fontSize: 11,
    paddingHorizontal: 8,
    marginTop: 18,
    textAlign: 'right',
  },
  loginButton: {
    flexDirection: 'row',
    marginTop: 24,
    backgroundColor: '#D2D2D2',
    paddingBottom: 6,
    borderRadius: 12,
  },
  loginButtonContent: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#555',
    borderRadius: 12,
  },
  loginButtonText: {
    fontSize: 16,
    marginLeft: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  registerButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#A5A5A5',
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  registerButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#595757',
  },
  icLine: {
    position: 'absolute',
    left: 24,
    width: 28,
    height: 28,
  },
  icLogin: {
    width: 20,
    height: 20,
  },
  icShowPassword: {
    width: 20,
    height: 20,
  },
  icClose: {
    width: 20,
    height: 20,
  },
  sectionExternalService: {
    marginTop: 24,
  },
});
