import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.ugurbilgin.esne',
  appName: 'Esne',
  webDir: 'dist',
  ios: {
    contentInset: 'never',
    zoomEnabled: false,
    scrollEnabled: true,
    backgroundColor: '#FCFBF9',
  },
};
export default config;
