import { Platform } from 'react-native';

// Alamat API backend Go (port 8080). Emulator Android memakai 10.0.2.2 untuk mengakses localhost komputer.
// Dapat diganti dengan variabel EXPO_PUBLIC_API_URL, misalnya alamat LAN komputer saat uji di HP fisik.
const DEFAULT_API = Platform.OS === 'android' ? 'http://10.0.2.2:8080' : 'http://localhost:8080';

export const API_BASE = process.env.EXPO_PUBLIC_API_URL || DEFAULT_API;
