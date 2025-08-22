import { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';

export default function HomeScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = 'ebefed9b4bb9f408acae77a5b494b0f9';

  const getWeather = async () => {
    if (!city.trim()) {
      Alert.alert('Error', 'Por favor ingresa una ciudad');
      return;
    }

    setLoading(true);
    setWeather(null);
    console.log('Buscando clima para la ciudad:', city);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );

      console.log('Código de respuesta:', response.status);

      if (!response.ok) {
        throw new Error('Ciudad no encontrada o error en la API');
      }

      const data = await response.json();
      console.log('Datos recibidos:', data);

      setWeather(data);
    } catch (error) {
      console.error('Error al obtener el clima:', error);
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consulta el Clima</Text>

      <TextInput
        style={styles.input}
        placeholder="Ingresa el nombre de la ciudad"
        value={city}
        onChangeText={setCity}
      />

      <Button title={loading ? 'Cargando...' : 'Buscar'} onPress={getWeather} />

      {loading && <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 10 }} />}

      {weather && (
        <View style={styles.result}>
          <Text style={styles.city}>{weather.name}, {weather.sys.country}</Text>
          <Text>Temperatura: {weather.main.temp}°C</Text>
          <Text>Sensación térmica: {weather.main.feels_like}°C</Text>
          <Text>Clima: {weather.weather[0].description}</Text>
          <Text>Humedad: {weather.main.humidity}%</Text>
          <Text>Viento: {weather.wind.speed} m/s</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#e0f7fa', // Color de fondo más suave
  },
  title: {
    fontSize: 28, // Aumentar el tamaño de la fuente
    fontWeight: 'bold',
    marginBottom: 30, // Aumentar el margen inferior
    textAlign: 'center',
    color: '#00796b', // Color de texto más atractivo
  },
  input: {
    borderWidth: 1,
    borderColor: '#4db6ac', // Color de borde más vibrante
    padding: 12, // Aumentar el padding
    marginBottom: 15, // Aumentar el margen inferior
    borderRadius: 8, // Bordes más redondeados
    backgroundColor: '#ffffff',
    shadowColor: '#000', // Agregar sombra
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Para Android
  },
  result: {
    marginTop: 25, // Aumentar el margen superior
    alignItems: 'center',
    padding: 20, // Aumentar el padding
    backgroundColor: '#b2ebf2', // Color de fondo más atractivo
    borderRadius: 12, // Bordes más redondeados
    shadowColor: '#000', // Agregar sombra
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Para Android
  },
  city: {
    fontSize: 24, // Aumentar el tamaño de la fuente
    fontWeight: 'bold',
    marginBottom: 8, // Aumentar el margen inferior
    color: '#004d40', // Color de texto más atractivo
  },
});
