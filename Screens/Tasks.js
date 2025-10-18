import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Button, TouchableOpacity, FlatList, Alert } from 'react-native';
import {useState} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function Tasks({navigation}) {
  const [tasks,setTasks]=useState([]);
  const [done,setDone]=useState([]);
  const [taskItems,setTaskItems] = useState('');
  const handleAddTask = (taskItems) => {
    if (taskItems) {
      const newItem = {
        id: Math.random().toString(),
        text: taskItems 
      };
    setTasks([...tasks, newItem]);
    }
  }
  const handleDone=(taskId)=>{
    const taskToMove = tasks.find(task => task.id === taskId);
    if (taskToMove) {
      setTasks(tasks.filter(task => task.id !== taskId));
      setDone([...done, taskToMove]);
    }
  }
  const handleCompletedTaskPress = (taskId) => {
    Alert.alert(
      "Completed Task",
      "What would you like to do with this task?",
      [
        {
          text: "Move Back",
          onPress: () => moveBackToTasks(taskId),
        },
        {
          text: "Remove",
          onPress: () => removeCompletedTask(taskId),
          style: "destructive"
        },
        {
          text: "Cancel",
          style: "cancel"
        },
        
      ],
      {
        cancelable:true,
        onDismiss: () => console.log("Dismissed"),
        }
    );
  };

    const removeCompletedTask = (taskId) => {
    setDone(done.filter(task => task.id !== taskId));
  };

  const moveBackToTasks = (taskId) => {
    const taskToMove = done.find(task => task.id === taskId);
    if (taskToMove) {
      setDone(done.filter(task => task.id !== taskId));
      setTasks([...tasks, taskToMove]);
    }
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleDone(item.id)}>
      <Text style={styles.task}>🪷{item.text}</Text>
    </TouchableOpacity>
  );
  const renderDoneItem = ({ item }) => (
    <TouchableOpacity onPress ={() => handleCompletedTaskPress(item.id)}>
      <Text style={styles.task}>🎀{item.text}</Text>
    </TouchableOpacity>
  );
  return (
    <View style={styles.container}>
      <SafeAreaView style={{flex:1, alignItems:'flex-center', justifyContent:'center'}}>
      <Text style={{fontSize:40,color:'#E7B94A', fontWeight:'bold', textAlign:'center', marginTop:10}}>To Do List</Text>
      <View style={styles.addtask}>
      <TextInput placeholder='Write a task' value={taskItems} onChangeText={setTaskItems} style={styles.writetask} placeholderTextColor={"#36454F"}  />
      <TouchableOpacity onPress={() => handleAddTask(taskItems)} style={{backgroundColor:'#FEBAAD', padding:10,marginTop:6,marginLeft:6, borderRadius:5}}>
        <Text style={{color:'charcoal'}}>Add Task</Text>
      </TouchableOpacity>
      </View>
      <View style={styles.section}>
      <Text style={{color:'#E7B94A',fontWeight:'bold', marginBottom:10, fontSize:30}}>Your Tasks</Text>
      {tasks.length>0?(
        <FlatList data={tasks} renderItem= {renderItem}  keyExtractor={item => item.id} />
        
    ) : (
      <Text style={{color:'#FEBAAD',fontSize:18}}>None for now, Time to Think of One!💡</Text>
    )
    
  }
  </View>
  <View style={styles.section}> 
      <Text style={{color:'#E7B94A',fontSize:30,marginBottom:10, fontWeight:'bold'}}>Completed Tasks</Text>
      {done.length>0?(
        <FlatList data={done} renderItem= {renderDoneItem}  keyExtractor={item => item.id} style={styles.done}/>
    ) : (
      <Text style={{color:'#febaad',fontSize:18}}>No Tasks Done Yet{`\n`}Tie your productivity shoes on and get started!🏆 </Text>
    )
  }
  </View>
      <StatusBar style="auto" />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#36454F',
  },
  addtask:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    margin:10,
    borderWidth:2,
    paddingVertical:10,
    borderCurve:10,
    borderRadius:10,
    borderColor:'#e7b94a',
  },
  writetask: {
    backgroundColor: '#FEBAAD',
    paddingHorizontal: 100,
    paddingVertical: 10,
    borderRadius: 6,
    marginTop: 6,
  },
  section: {
    flex:1,
    padding:10,
  },
  task: {
    flexDirection:'column',
    width:400,
    flex:1,
    fontSize:18,
    color:'#febaadff'
  },
  done:{
    fontcolor:'#FEBAAD',
    textDecoration:'strike-through',
    opacity:0.5,
    fontSize:18,

  }
});
