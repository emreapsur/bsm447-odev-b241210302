import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function OyuncuSatiri({ sira, kullaniciAdi, puan, avatar, onPress }) {
  return (
    <TouchableOpacity style={styles.satir} onPress={onPress}>
      <Text style={styles.sira}>#{sira}</Text>
      <Image source={{ uri: avatar }} style={styles.avatar} />
      <Text style={styles.isim}>{kullaniciAdi}</Text>
      <Text style={styles.puan}>{puan}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    backgroundColor: '#fff',
  },
  sira: {
    width: 40,
    fontWeight: 'bold',
    color: '#64748b',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#e2e8f0',
  },
  isim: {
    flex: 1,
    fontSize: 16,
  },
  puan: {
    fontWeight: 'bold',
    color: '#16a34a',
  },
});
