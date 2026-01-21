import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pamukcu.sarrafiye',
  appName: 'Pamukçu Sarrafiye',
  webDir: 'dist/public',
  server: {
    androidScheme: 'https'
  },
  android: {
    allowMixedContent: true
  },
  ios: {
    scheme: 'https'
  }
};

export default config;