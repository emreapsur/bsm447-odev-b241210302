import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import OyuncuSatiri from '../components/OyuncuSatiri';
import { kaydedilenleriOku } from '../storage';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  useFocusEffect(
    useCallback(() => {
      kaydedilenleriOku().then((liste) => setKayitlar(liste));
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={kayitlar}
        keyExtractor={(oyuncu) => String(oyuncu.player_id)}
        renderItem={({ item }) => (
          <OyuncuSatiri
            sira={item.rank}
            kullaniciAdi={item.username}
            puan={item.score}
            avatar={item.avatar}
            onPress={() => navigation.navigate('Detay', { oyuncu: item })}
          />
        )}
        ListEmptyComponent={<Text style={styles.bos}>Henüz kayıt yok</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bos: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#64748b',
  },
});
