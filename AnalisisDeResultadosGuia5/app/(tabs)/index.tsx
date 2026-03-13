import React from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { Card } from '@rneui/themed';

export default function HomeScreen() {
  const comidas = [
    { id: 1, nombre: 'Pupusas de Queso', calorias: '350 kcal', foto: 'https://i0.wp.com/irecetasfaciles.com/wp-content/uploads/2019/12/Tortita-salvadore%C3%B1a-de-frijoles-con-queso.jpg?fit=900%2C599&ssl=1' },
    { id: 2, nombre: 'Tamal de Elote', calorias: '250 kcal', foto: 'https://cdn7.kiwilimon.com/recetaimagen/14561/640x426/6941.jpg.webp' },
    { id: 3, nombre: 'Pasteles de Carne', calorias: '280 kcal', foto: 'https://www.recetassalvador.com/base/stock/Recipe/los-pastelitos/los-pastelitos_web.jpg.webp' },
    { id: 4, nombre: 'Enchiladas', calorias: '320 kcal', foto: 'https://www.recetasnestlecam.com/sites/default/files/styles/recipe_detail_desktop_new/public/srh_recipes/563766edf4108296f54f07fac7175001.webp?itok=P0oL6_bc' },
    { id: 5, nombre: 'Sopa de Pata', calorias: '550 kcal', foto: 'https://recetassalvadorenas.com/wp-content/uploads/2014/03/sopa-de-patas.jpg' }
  ];

  return (
    <View style={styles.container}>
      {/* Header Fijo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Platillos Salvadoreños</Text>
      </View>

      {/* Contenido con Scroll*/}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContainer}>
        {comidas.map((item) => (
          <Card key={item.id} containerStyle={styles.card}>
            <Card.Title style={styles.cardTitle}>{item.nombre}</Card.Title>
            <Card.Divider />
            <Card.Image 
              source={{ uri: item.foto }} 
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.caloriasBox}>
              <Text style={styles.caloriasText}>Calorías: {item.calorias}</Text>
            </View>
          </Card>
        ))}
      </ScrollView>

      {/*Footer Fijo*/}
      <View style={styles.footerBar}>
        <Text style={styles.footerText}>Hecho por Edwin Leiva. Vista desde un iPhone 15 Plus</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  card: {
    borderRadius: 15,
    padding: 10,
    marginHorizontal: 10,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
  },
  image: {
    borderRadius: 10,
    height: 180,
  },
  caloriasBox: {
    marginTop: 10,
    alignItems: 'center',
  },
  caloriasText: {
    fontSize: 15,
    color: '#ff6600',
    fontWeight: 'bold',
  },
  footerBar: {
    backgroundColor: '#000000',
    paddingVertical: 15,
    paddingBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  footerText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '500',
    textAlign: 'center',
  },
});
