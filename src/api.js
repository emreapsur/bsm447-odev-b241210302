const ADRES = 'https://api.chess.com/pub/leaderboards';

export async function bulletOyunculariniGetir() {
  const cevap = await fetch(ADRES);

  if (!cevap.ok) {
    throw new Error('Veri alınamadı: ' + cevap.status);
  }

  const veri = await cevap.json();
  return veri.live_bullet;
}

export function bayrakEmojisi(ulkeAdresi) {
  if (!ulkeAdresi) return '🏳️';
  const kod = ulkeAdresi.slice(-2).toUpperCase();
  if (kod === 'XX' || !/^[A-Z]{2}$/.test(kod)) return '🏳️';
  return String.fromCodePoint(
    ...[...kod].map((harf) => 0x1f1e6 + harf.charCodeAt(0) - 65)
  );
}
