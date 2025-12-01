import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { theme } from "../utils/theme";
import WelcomeScreen from "../screens/Welcome";
import Login from "../screens/Login";
import { AuthStackParamList } from "../types";

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => (
  <Stack.Navigator
    initialRouteName="Welcome"
    screenOptions={{
      headerTitleStyle: {
        fontFamily: theme.fonts.semibold,
        fontSize: 20,
        color: theme.palette.text.dark,
      },
      headerBackTitleStyle: {
        fontFamily: theme.fonts.regular,
        fontSize: 16,
      },
      // gestureEnabled: false,
    }}
  >
    <Stack.Screen
      name="Welcome"
      component={WelcomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Login"
      component={Login}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default AuthStack;
