import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { bulletOyunculariniGetir } from '../api';
import OyuncuSatiri from '../components/OyuncuSatiri';
import { sonAramalariOku, sonAramalariYaz } from '../storage';

export default function ListeEkrani({ navigation }) {
  const [oyuncular, setOyuncular] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');
  const [sonAramalar, setSonAramalar] = useState([]);

  useEffect(() => {
    bulletOyunculariniGetir()
      .then((liste) => setOyuncular(liste))
      .catch((e) => setHata(e.message))
      .finally(() => setYukleniyor(false));
    sonAramalariOku().then((liste) => setSonAramalar(liste));
  }, []);

  function aramayiKaydet() {
    const kelime = arama.trim();
    if (kelime === '') return;
    const digerleri = sonAramalar.filter(
      (eski) => eski.toLowerCase() !== kelime.toLowerCase()
    );
    const yeniListe = [kelime, ...digerleri].slice(0, 5);
    setSonAramalar(yeniListe);
    sonAramalariYaz(yeniListe);
  }

  const filtrelenmis = oyuncular.filter((oyuncu) =>
    oyuncu.username.toLowerCase().includes(arama.trim().toLowerCase())
  );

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
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Oyuncu ara..."
        value={arama}
        onChangeText={setArama}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={aramayiKaydet}
      />
      <View style={styles.cipler}>
        {sonAramalar.map((kelime) => (
          <TouchableOpacity
            key={kelime}
            style={styles.cip}
            onPress={() => setArama(kelime)}
          >
            <Text style={styles.cipYazi}>🕘 {kelime}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={filtrelenmis}
        keyExtractor={(oyuncu) => String(oyuncu.player_id)}
        renderItem={({ item }) => (
          <OyuncuSatiri
            sira={item.rank}
            kullaniciAdi={item.username}
            puan={item.score}
            avatar={item.avatar}
            onPress={() => {
              aramayiKaydet();
              navigation.navigate('Detay', { oyuncu: item });
            }}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.bos}>"{arama}" ile eşleşen oyuncu yok.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12,
    backgroundColor: '#fff',
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hata: {
    color: '#dc2626',
  },
  aramaKutusu: {
    marginHorizontal: 12,
    marginBottom: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    fontSize: 16,
  },
  cipler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  cip: {
    backgroundColor: '#e2e8f0',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  cipYazi: {
    fontSize: 13,
    color: '#334155',
  },
  bos: {
    textAlign: 'center',
    marginTop: 20,
    color: '#64748b',
  },
});
