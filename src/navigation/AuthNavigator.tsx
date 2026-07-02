import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from '@/screens/auth/WelcomeScreen';
import { OnboardingScreen } from '@/screens/onboarding/OnboardingScreen';
import { SignUpScreen } from '@/screens/auth/SignUpScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { OTPScreen } from '@/screens/auth/OTPScreen';
import { ForgotPasswordScreen } from '@/screens/auth/ForgotPasswordScreen';
import { ResetPasswordScreen } from '@/screens/auth/ResetPasswordScreen';
import { ProfileSetupScreen } from '@/screens/onboarding/ProfileSetupScreen';
import { useAuth } from '@/hooks';
import { authService } from '@/services';
import { useAuthStore } from '@/store/authStore';

export type AuthStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  SignUp: undefined;
  Login: undefined;
  OTP: { email: string };
  ForgotPassword: undefined;
  ResetPassword: undefined;
  ProfileSetup: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  const { loginMutation, signupMutation, updateProfile } = useAuth();
  const login = useAuthStore((s) => s.login);

  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: '#0A0A0A' } }}
    >
      <Stack.Screen name="Welcome">
        {({ navigation }) => (
          <WelcomeScreen
            onGetStarted={() => navigation.navigate('Onboarding')}
            onLogin={() => navigation.navigate('Login')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Onboarding">
        {({ navigation }) => (
          <OnboardingScreen
            onComplete={() => navigation.navigate('SignUp')}
            onLogin={() => navigation.navigate('Login')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="SignUp">
        {({ navigation }) => (
          <SignUpScreen
            loading={signupMutation.isPending}
            onSignUp={(data) => {
              signupMutation.mutate(data, {
                onSuccess: (result) => {
                  login(result.user, result.token);
                  navigation.navigate('OTP', { email: data.email });
                },
              });
            }}
            onLogin={() => navigation.navigate('Login')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="OTP">
        {({ navigation, route }) => (
          <OTPScreen
            email={route.params.email}
            loading={false}
            onVerify={async () => {
              await authService.verifyOtp('000000');
              navigation.navigate('ProfileSetup');
            }}
            onResend={() => {}}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Login">
        {({ navigation }) => (
          <LoginScreen
            loading={loginMutation.isPending}
            onLogin={(email, password) => {
              loginMutation.mutate({ email, password });
            }}
            onSignUp={() => navigation.navigate('SignUp')}
            onForgotPassword={() => navigation.navigate('ForgotPassword')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ForgotPassword">
        {({ navigation }) => (
          <ForgotPasswordScreen onSend={() => {}} onBack={() => navigation.navigate('Login')} />
        )}
      </Stack.Screen>

      <Stack.Screen name="ResetPassword">
        {({ navigation }) => (
          <ResetPasswordScreen onReset={() => {}} onBack={() => navigation.navigate('Login')} />
        )}
      </Stack.Screen>

      <Stack.Screen name="ProfileSetup">
        {() => (
          <ProfileSetupScreen
            onComplete={(data) => {
              updateProfile({ ...data, profileComplete: true });
            }}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
