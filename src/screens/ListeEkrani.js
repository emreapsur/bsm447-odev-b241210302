import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { bulletOyunculariniGetir } from '../api';
import OyuncuSatiri from '../components/OyuncuSatiri';

export default function ListeEkrani() {
  const [oyuncular, setOyuncular] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    bulletOyunculariniGetir()
      .then((liste) => setOyuncular(liste))
      .catch((e) => setHata(e.message))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
        <Text>Oyuncular yükleniyor...</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Text style={styles.hata}>{hata}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Bullet Liderleri ⚡</Text>
      <FlatList
        data={oyuncular}
        keyExtractor={(oyuncu) => String(oyuncu.player_id)}
        renderItem={({ item }) => (
          <OyuncuSatiri
            sira={item.rank}
            kullaniciAdi={item.username}
            puan={item.score}
            avatar={item.avatar}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  baslik: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  hata: {
    color: '#dc2626',
  },
});
