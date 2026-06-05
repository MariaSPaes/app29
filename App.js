import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

  export default function Contador() {
  const [count, setCount] = useState(0);

  const aumentar = () => setCount(count + 1);
  const diminuir = () => setCount(count - 1);
  const resetar = () => setCount(0);
  return (
    <View style={estilos.container}>
  <View style={estilos.View}>
    <Text style={estilos.titulo}>Contador</Text>

  <Text style={estilos.numero}>{count}</Text>

    <TouchableOpacity style={estilos.botaoAumentar} onPress={aumentar}>
    <Text style={estilos.botaoTexto}>Aumentar</Text>
  </TouchableOpacity>

    <TouchableOpacity style={estilos.botaoDiminuir} onPress={diminuir}>
   <Text style={estilos.botaoTexto}>Diminuir</Text>
    </TouchableOpacity>

    <TouchableOpacity style={estilos.botaoReset} onPress={resetar}>
  <Text style={estilos.botaoTexto}>Resetar</Text>
  </TouchableOpacity>
   </View>
    </View>
  );
  }

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    justifyContent: 'center', 
    alignItems: 'center',   
  },
  View: {
    backgroundColor: '#f1f1f1',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  titulo: {
    color: '#000000',
    fontSize: 28,
    fontWeight: 'medium',
    marginBottom: 10,
  },
  numero: {
    color: '#000000', 
    fontSize: 70,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  botaoAumentar: {
    backgroundColor: '#ff0000',
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginVertical: 8,
    width: 200,
    alignItems: 'center',
  },
  botaoDiminuir: {
    backgroundColor: '#440000',
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginVertical: 8,
    width: 200,
    alignItems: 'center',
  },
  botaoReset: {
    backgroundColor: '#585858',
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginVertical: 8,
    width: 200,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});