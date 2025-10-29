import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

const myVariable = "Native";
const textcontent = ` ${myVariable}`;
export default function App() {
  return (
    <View style={styles.container}>
      <Text>
        La palabra ingresada es:
          {""}
        <Text style={styles.innerText}>{textcontent}</Text>
        </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f15a8aff', // igual al anterior
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  innerText: {
    color: 'red',
  },
});
