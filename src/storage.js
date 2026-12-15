import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

export async function kaydedilenleriOku() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

export async function kaydet(oyuncu) {
  const liste = await kaydedilenleriOku();
  if (liste.some((o) => o.player_id === oyuncu.player_id)) return;
  const yeniListe = [...liste, oyuncu];
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
}

export async function cikar(playerId) {
  const liste = await kaydedilenleriOku();
  const yeniListe = liste.filter((o) => o.player_id !== playerId);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
}

export async function kayitliMi(playerId) {
  const liste = await kaydedilenleriOku();
  return liste.some((o) => o.player_id === playerId);
}

const ARAMA_ANAHTARI = 'sonAramalar';

export async function sonAramalariOku() {
  const metin = await AsyncStorage.getItem(ARAMA_ANAHTARI);
  return metin ? JSON.parse(metin) : [];
}

export async function sonAramalariYaz(liste) {
  await AsyncStorage.setItem(ARAMA_ANAHTARI, JSON.stringify(liste));
}
