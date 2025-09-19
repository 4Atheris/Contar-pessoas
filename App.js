import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [count, setCount] = useState(0);
  const [maxLimit, setMaxLimit] = useState(10); 
  const [showAlert, setShowAlert] = useState(false);

useEffect(() => {
loadData();
  }, []);

useEffect(() => {
  if (maxLimit === '' || isNaN(maxLimit)) return; 
  checkLimit(count, maxLimit);
}, [count, maxLimit]);

const loadData = async () => {
  try {
  const savedCount = await AsyncStorage.getItem('count');
  const savedLimit = await AsyncStorage.getItem('maxLimit');
  if (savedCount !== null) {
  const parsedCount = parseInt(savedCount, 10);
  setCount(parsedCount);
}
  if (savedLimit !== null) {
 setMaxLimit(parseInt(savedLimit, 10));
}
}catch (error) {
  console.error('Erro ao carregar dados:', error);
}
};

const saveData = async () => {
try {
  await AsyncStorage.setItem('count', count.toString());

      // Não sei se a desgraça do alert está funcionando corretamente (Usei ajuda de IA no Alert)
  if (typeof maxLimit === 'number' && !isNaN(maxLimit)) {
  await AsyncStorage.setItem('maxLimit', maxLimit.toString());
}
} catch (error) {
  console.error('Erro ao salvar dados:', error);
}
};

const checkLimit = (currentCount, currentLimit) => {
  console.log('checkLimit chamado - currentCount:', currentCount, 'currentLimit:', currentLimit);
  if (currentCount >= currentLimit) {
  if (!showAlert) {
  setShowAlert(true);
  Alert.alert('Atenção!', 'O limite máximo foi atingido!');
}
} else {
  if (showAlert) {
  setShowAlert(false);
}
}
};

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    saveData();
    checkLimit(newCount, maxLimit);
  };

  const decrement = () => {
    const newCount = Math.max(0, count - 1);
    setCount(newCount);
    saveData();
    checkLimit(newCount, maxLimit);
  };

  const updateLimit = (text) => {
    if (text === '') {
      setMaxLimit('');
      setShowAlert(false); 
    }

    const newLimit = parseInt(text, 10);

    if (isNaN(newLimit) || newLimit < 1) {
      return;
    }
    setMaxLimit(newLimit);
    
    if (count < newLimit && showAlert) {
      setShowAlert(false);
    }
    saveData();
  };

  return (
<View style={[styles.container, showAlert && styles.alertContainer]}>
  <Text style={styles.title}>Contador de Pessoas</Text>

<Text style={[styles.count, showAlert && styles.alertCount]}>
  {count}
  {showAlert && <Text style={styles.alertText}> (Limite atingido!)</Text>}
</Text>

<View style={styles.buttons}>
<TouchableOpacity style={[styles.button, styles.decrementButton]} onPress={decrement}>
  <Text style={styles.buttonText}>-</Text>
</TouchableOpacity>

  <TouchableOpacity
  style={[
  styles.button,
  styles.incrementButton,
  (showAlert || count >= maxLimit) && styles.disabledButton,
]}
  onPress={increment}
  disabled={showAlert || count >= maxLimit}
>
  <Text style={styles.buttonText}>+</Text>
  </TouchableOpacity>
</View>

  <View style={styles.limitSection}>
  <Text style={styles.label}>Limite Máximo:</Text>
  <TextInput
 style={styles.input}
  value={maxLimit.toString()}
  onChangeText={updateLimit}
  keyboardType="numeric"
  placeholder="Ex: 5"
  />
</View>

  <Text style={styles.info}>
   dale 
  </Text>
</View>
 );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffffff',
    padding: 20,
  },
  alertContainer: {
    backgroundColor: '#b4b4b4ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 50,
    color: '#000000ff',
  },
  count: {
    fontSize: 72,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#9d00acff',
  },
  alertCount: {
    color: '#ff0000ff',
  },
  alertText: {
    fontSize: 18,
    color: '#FF3B30',
    fontWeight: 'normal',
  },
  buttons: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  button: {
    width: 80,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  decrementButton: {
    backgroundColor: '#a151c7ff',
  },
  incrementButton: {
    backgroundColor: '#a151c7ff',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  limitSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ffffffff',
    padding: 10,
    borderRadius: 5,
    width: 100,
    textAlign: 'center',
    fontSize: 18,
  },
  info: {
    fontSize: 14,
    color: '#1eff00ff',
    textAlign: 'center',
  },
});