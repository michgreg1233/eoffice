import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_BASE } from './src/config';
import { MENU, statusDariHealth } from './src/menu';

export default function App() {
  const [tab, setTab] = useState(MENU[0]);
  const [status, setStatus] = useState('Memeriksa API…');

  useEffect(() => {
    fetch(`${API_BASE}/api/v1/health`)
      .then((res) => res.json())
      .then((data) => setStatus(statusDariHealth(data)))
      .catch(() => setStatus('API tidak terhubung'));
  }, []);

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.topbar}>
        <Text style={styles.brand}>E-Office CBD</Text>
        <Text style={styles.badge} accessibilityLabel="Mode simulasi">SIMULASI</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">{tab}</Text>
        <Text style={styles.status} accessibilityLiveRegion="polite">{status}</Text>
      </View>

      <View style={styles.nav} accessibilityRole="tablist">
        {MENU.map((item) => {
          const aktif = item === tab;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.navItem, aktif && styles.navItemAktif]}
              onPress={() => setTab(item)}
              accessibilityRole="tab"
              accessibilityState={{ selected: aktif }}
            >
              <Text style={[styles.navText, aktif && styles.navTextAktif]}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const DONGKER = '#12304f';
const ABU = '#5b6670';
const AKSEN = '#0f766e';

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#ffffff' },
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: DONGKER,
  },
  brand: { color: '#ffffff', fontWeight: '700', fontSize: 16 },
  badge: {
    color: '#ffffff',
    backgroundColor: AKSEN,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
  },
  content: { flex: 1, padding: 16 },
  title: { fontSize: 22, color: DONGKER, fontWeight: '600', marginBottom: 12 },
  status: {
    color: ABU,
    backgroundColor: '#e3f4f2',
    padding: 12,
    borderRadius: 8,
  },
  nav: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#d5dce2',
    backgroundColor: '#f2f5f7',
  },
  navItem: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', padding: 4 },
  navItemAktif: { borderTopWidth: 3, borderTopColor: AKSEN },
  navText: { color: ABU, fontSize: 11, textAlign: 'center' },
  navTextAktif: { color: DONGKER, fontWeight: '700' },
});
