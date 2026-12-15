import { useEffect, useState } from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { bayrakEmojisi } from '../api';
import { cikar, kayitliMi, kaydet } from '../storage';

export default function DetayEkrani({ route, navigation }) {
  const { oyuncu } = route.params;
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: oyuncu.username });
    kayitliMi(oyuncu.player_id).then((sonuc) => setKayitli(sonuc));
  }, [oyuncu, navigation]);

  async function kaydetVeyaCikar() {
    if (kayitli) {
      await cikar(oyuncu.player_id);
      setKayitli(false);
    } else {
      await kaydet(oyuncu);
      setKayitli(true);
    }
  }

  const yon = oyuncu.trend_score?.direction;
  const delta = oyuncu.trend_score?.delta;
  let trendYazi = '—';
  let trendRenk = '#64748b';
  if (yon === 1) {
    trendYazi = '↑ ' + delta;
    trendRenk = '#16a34a';
  } else if (yon === -1) {
    trendYazi = '↓ ' + delta;
    trendRenk = '#dc2626';
  }

  const ulkeKodu = oyuncu.country ? oyuncu.country.slice(-2) : '—';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: oyuncu.avatar }} style={styles.avatar} />
      <Text style={styles.kullaniciAdi}>{oyuncu.username}</Text>

      <View style={styles.kart}>
        <Satir etiket="Ad" deger={oyuncu.name || '—'} />
        <Satir etiket="Unvan" deger={oyuncu.title || '—'} />
        <Satir
          etiket="Ülke"
          deger={bayrakEmojisi(oyuncu.country) + ' ' + ulkeKodu}
        />
        <Satir etiket="Sıra" deger={'#' + oyuncu.rank} />
        <Satir etiket="Puan" deger={oyuncu.score} />
        <View style={styles.satir}>
          <Text style={styles.etiket}>Trend</Text>
          <Text style={[styles.deger, { color: trendRenk }]}>{trendYazi}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.dugme, { backgroundColor: '#2563eb' }]}
        onPress={() => {
          if (oyuncu.url) Linking.openURL(oyuncu.url);
        }}
      >
        <Text style={styles.dugmeYazi}>Profili aç</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.dugme,
          { backgroundColor: kayitli ? '#dc2626' : '#16a34a' },
        ]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet ⭐'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Satir({ etiket, deger }) {
  return (
    <View style={styles.satir}>
      <Text style={styles.etiket}>{etiket}</Text>
      <Text style={styles.deger}>{deger}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e2e8f0',
  },
  kullaniciAdi: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  kart: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  etiket: {
    color: '#64748b',
    fontSize: 16,
  },
  deger: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dugme: {
    width: '100%',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  dugmeYazi: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
