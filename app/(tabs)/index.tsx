import {View, Text,TextInput,Button,StyleSheet} from 'react-native';
import { useState } from 'react';
export default function Calculator(){
  const [num1,Setnum] = useState('');
  const [num2,Setnum2] = useState('');
  const [result,Setresult] = useState('');
  const Addition = ()=>{
    const sum = parseFloat(num1)+parseFloat(num2);
    Setresult(sum.toString());
  }
  const Sub=()=>{
    const sub = parseFloat(num1)-parseFloat(num2);
    Setresult(sub.toString());
  }
  const Mul=()=>{
    const mul = parseFloat(num1)*parseFloat(num2);
    Setresult(mul.toString());
  }
  const Div=()=>{
    if(parseFloat(num2)===0){
      Setresult('Error: Division by zero');
    }else{
      const div = parseFloat(num1)/parseFloat(num2);
      Setresult(div.toString());
    }
  }
  return(
    <View style={styles.container}>
    <Text style = {styles.title}>Calculator</Text>
    <TextInput
    style={styles.input}
    placeholder="Enter first number"
    keyboardType="numeric"
    value={num1}
    onChangeText={Setnum}
    />
    <TextInput
    style={styles.input}
    placeholder="Enter second number"
    keyboardType="numeric"
    value={num2}
    onChangeText={Setnum2}
    />
    <View style={styles.buttons}>
      <Button title="Add" onPress={Addition}/>
      <Button title="Sub" onPress={Sub}/>
      <Button title="Multiply" onPress={Mul}/>
      <Button title="Divide" onPress={Div}/>
    </View>
    <Text style={styles.result}>Result: {result}</Text>
  </View>
  );

}
const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    marginBottom: 20,
  },

  input: {
    width: 200,
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },

  buttons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },

  result: {
    marginTop: 20,
    fontSize: 22,
  },
});