import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import React, {useState} from 'react';

export default function App() {
  const [count,setCount]=useState(0);
  const decrease=()=>{
    setCount(count-1);
  }
  const increase=()=>{
    setCount(count+1)
  }
  return (
    <View style={styles.container}>
      <View style={styles.subcontainer}>
      <Text style={styles.heading}>Counter App</Text> 
      </View>
      <View style={styles.subcontainer}>
      <Text style={styles.counter}>Current count: {`\n`}
      <Text style={styles.count}>{count}</Text>
      </Text>
      <TouchableOpacity style = {styles.increase} onPress={()=>increase()}> 
        <Text style={styles.button}>Increase</Text>
         </TouchableOpacity>
      <TouchableOpacity style={styles.decrease} onPress={()=>decrease()}>
        <Text style={styles.button}>Decrease</Text> 
      </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b2ac88',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  heading:{
    fontSize:50,
    fontWeight:'bold',
    color:'#800020',
    textAlign:'center',

  },
  subcontainer:{padding:50, borderWidth:10, borderRadius:6, borderColor:'#e1ad01'},
  counter:{
    fontSize:40,
    textAlign:'center',
    color:'#800020',
    marginBottom:15,
  },
  count:{
    fontSize:35,
    textAlign:'center',
    color:'#800020',

  },
  increase:{
    backgroundColor: '#e1ad01',
    paddingHorizontal:100,
    paddingVertical:16,
    borderRadius:6,
    borderRadius:10,
    marginTop:50,
  },
  decrease:{
    backgroundColor: '#e1ad01',
    padding:16,
    borderRadius:6,
    borderRadius:10,
    marginTop:50,
  },
  button:{
    textAlign: 'center',
    color: '#800020',
    fontSize:18
  }
});
