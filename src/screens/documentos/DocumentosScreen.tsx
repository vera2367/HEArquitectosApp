import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Button, StyleSheet } from 'react-native';
import firestore from '@react-native-firebase/firestore';

// Tipo de datos del proyecto
type Proyecto = {
  id: string;
  nombre: string;
  descripcion: string;
};

export default function ProyectosScreen() {
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // 🔹 Cargar proyectos en tiempo real
  useEffect(() => {
    const unsubscribe = firestore()
      .collection('proyectos')
      .orderBy('createdAt', 'desc')
      .onSnapshot(snapshot => {
        const lista: Proyecto[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Proyecto[];
        setProyectos(lista);
      });

    return () => unsubscribe();
  }, []);

  // 🔹 Crear un nuevo proyecto
  const crearProyecto = async () => {
    if (!nombre.trim()) return;

    await firestore().collection('proyectos').add({
      nombre,
      descripcion,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });

    setNombre('');
    setDescripcion('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📂 Lista de Proyectos</Text>

      {/* Formulario para crear proyecto */}
      <TextInput
        placeholder="Nombre del proyecto"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
        style={styles.input}
      />
      <Button title="Agregar Proyecto" onPress={crearProyecto} />

      {/* Lista de proyectos */}
      <FlatList
        data={proyectos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text>{item.descripcion}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 },
  card: { backgroundColor: '#f5f5f5', padding: 15, marginVertical: 5, borderRadius: 8 },
  nombre: { fontSize: 16, fontWeight: 'bold' },
});
