import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [jumlah, setJumlah] = useState(0);
  return (
    <View style={s.layar}>
      <Text style={s.judul}>Build berhasil</Text>
      <Text style={s.angka}>{jumlah}</Text>
      <Pressable style={s.tombol} onPress={() => setJumlah(jumlah + 1)}>
        <Text style={s.teksTombol}>Tambah</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  layar: { flex: 1, backgroundColor: '#0F3D3E', alignItems: 'center', justifyContent: 'center' },
  judul: { color: '#FFFFFF', fontSize: 28, fontWeight: '700' },
  angka: { color: '#FFD166', fontSize: 96, fontWeight: '800', marginVertical: 24 },
  tombol: { backgroundColor: '#FFD166', paddingHorizontal: 48, paddingVertical: 16, borderRadius: 12 },
  teksTombol: { color: '#0F3D3E', fontSize: 18, fontWeight: '700' },
});
