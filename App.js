import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Calculator = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);


  const buttons = [
    ['C', '+/-', '%', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];



  const handleClear = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleDigit = (digit) => {
    if (waitingForSecondOperand) {
      setDisplayValue(String(digit));
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? String(digit) : displayValue + String(digit));
    }
  };

  const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(displayValue);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplayValue(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    if (firstOperand === null || operator === null) {
      return;
    }

    const secondOperand = parseFloat(displayValue);
    const result = calculate(firstOperand, secondOperand, operator);

    setDisplayValue(String(result));
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(true);
  };

  const calculate = (num1, num2, op) => {
    switch (op) {
      case '+':
        return num1 + num2;
      case '-':
        return num1 - num2;
      case '*':
        return num1 * num2;
      case '/':
        return num1 / num2;
      default:
        return num2;
    }
  };
  
  const handlePress = (value) => {
    if (!isNaN(parseFloat(value))) { 
      handleDigit(value);
    } else if (value === '.') {
        if (waitingForSecondOperand) {
            setDisplayValue('.');
            setWaitingForSecondOperand(false);
        } else if (!displayValue.includes('.')) {
            setDisplayValue(displayValue + '.');
        }
    } else if (value === 'C') {
      handleClear();
    } else if (['+', '-', '*', '/'].includes(value)) {
      handleOperator(value);
    } else if (value === '=') {
      handleEquals();
    }
  };


  const renderButton = (value) => (
    <TouchableOpacity
      key={value}
      style={[styles.button, isOperator(value) && styles.operatorButton]}
      onPress={() => handlePress(value)}
    >
      <Text style={styles.buttonText}>{value}</Text>
    </TouchableOpacity>
  );

  const isOperator = (value) => ['/', '*', '-', '+'].includes(value);

  return (
    <View style={styles.container}>
      {/* Display Area */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1}>{displayValue}</Text>
      </View>

      {/* Buttons Area */}
      <View style={styles.buttonsContainer}>
        {buttons.map((row, index) => (
          <View key={index} style={styles.row}>
            {row.map(renderButton)}
          </View>
        ))}
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6db6e7ff', 
    paddingTop: 35, 
  },
  displayContainer: {
    flex: 2,
    backgroundColor: '#2c3e50', 
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },
  displayText: {
    color: '#ecf0f1',
    fontSize: 70,
    fontWeight: '300',
  },
  buttonsContainer: {
    flex: 5,
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    flex: 1,
    margin: 5,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    minWidth: 70, 
  },
  operatorButton: {
    backgroundColor: '#e67e22', 
  },
  buttonText: {
    fontSize: 30,
    color: '#2c3e50',
  },
});

export default Calculator;