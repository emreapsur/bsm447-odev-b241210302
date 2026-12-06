import { StyleSheet, Text, View } from 'react-native';

export default function ListeEkrani() {
  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Liste Ekranı 📋</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  baslik: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
