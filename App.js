
import Tasks from './Screens/Tasks';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
       <Stack.Navigator initialRouteName='Tasks'>
         <Stack.Screen name="Tasks" component={Tasks} options={{headerShown:false}}  />
       </Stack.Navigator>
     </NavigationContainer>
  );
}