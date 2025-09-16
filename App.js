import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/miniteen.gif')} style={styles.image} />
      <Text style={{fontSize: 40,fontWeight: 'bold'}}>HELLO WORLD</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ae6060d4',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  image: {
    justifyContent:'flex-start',
    height: 200,
    width: 400,
    borderColor: 'pink',
  },
});
