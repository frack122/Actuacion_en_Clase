import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, View, Animated, Easing } from 'react-native';
import { Image } from 'expo-image';
import { useEffect, useRef } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function App() {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 6000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
  }, []);

  const backgroundInterpolation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['#f15a8a', '#ff8fab'],
  });

  return (
    <LinearGradient
      colors={['#f15a8a', '#ff8fab', '#f15a8a']}
      style={styles.gradientBackground}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.topSection}>
          <Image 
            style={styles.image}
            source='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREsGSYTtOWBhILtROtjAe7o7sEBt_HIbOZRg&s'
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
          />
          <Text style={styles.title}>Formulario de Registro</Text>
          <Text style={styles.subtitle}>Por favor completa tus datos</Text>
        </View>

        <View style={styles.formCard}>
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu Nombre Primero"
            placeholderTextColor="#666"
          />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu Nombre Segundo"
            placeholderTextColor="#666"
          />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu Apellido Paterno"
            placeholderTextColor="#666"
          />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu Apellido Materno"
            placeholderTextColor="#666"
          />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu cédula de identidad"
            placeholderTextColor="#666"
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu dirección"
            placeholderTextColor="#666"
          />
        </View>

        <StatusBar style="light" />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 50,
  },
  topSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: 280,
    height: 70,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    color: '#fff',
    fontSize: 16,
    marginTop: 4,
    opacity: 0.9,
    marginBottom: 10,
  },
  formCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    width: '85%',
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
  },
  input: {
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    marginVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
});
