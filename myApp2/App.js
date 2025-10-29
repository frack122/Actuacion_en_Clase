import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, View, Animated, Easing } from 'react-native';
import { Image } from 'expo-image';
import { useEffect, useRef } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function App() {
  // 🔹 Animación para el fondo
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
          <Text style={styles.container2}>
            Bienvenido a mi app de
            <Text style={styles.innerText}> React Native!</Text>
          </Text>

          <Image
            source={{
              uri: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcR38eCsSmtxyUSbRKjQK_u1hmaHRmIxKXTOmmPP9G-S9I_v0jVdpqf3s4cwSb1F2ZdwXttNHVzPNISij7O0cRuq5oC1FU564Wqe1LcufA',
            }}
            style={styles.logo}
            placeholder={{ blurhash }}
            contentFit="contain"
            transition={1000}
          />
        </View>

        <View style={styles.inputSection}>
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu nombre"
            placeholderTextColor="#666"
          />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu apellido"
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
    justifyContent: 'flex-start', // los inputs quedan más arriba
    paddingVertical: 40,
  },
  topSection: {
    alignItems: 'center',
  },
  container2: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    textAlign: 'center',
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    paddingVertical: 20,
    paddingHorizontal: 10,
    width: '100%',
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5,
  },
  innerText: {
    color: '#fff700',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logo: {
    width: 180,
    height: 180,
    marginVertical: 15,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  inputSection: {
    width: '100%',
    alignItems: 'center',
    marginTop: 10, // sube los inputs
  },
  input: {
    height: 45,
    borderColor: '#ffffffcc',
    borderWidth: 1,
    borderRadius: 12,
    width: '80%',
    marginVertical: 10,
    paddingLeft: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    elevation: 3,
  },
});
