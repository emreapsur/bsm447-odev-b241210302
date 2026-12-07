import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Kaydedilenler ⭐</Text>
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
