import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ListeEkrani from './src/screens/ListeEkrani';

export default function App() {
  return (
    <View style={styles.container}>
      <ListeEkrani />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
