import { useEffect, useState } from 'react';
import { NativeModules } from 'react-native';

export function useDeviceName() {
  const [deviceName, setDeviceName] = useState('...');

  useEffect(() => {
    const loadDeviceName = async () => {
      try {
        const name = await NativeModules.DeviceModule.getDeviceName();
        setDeviceName(name);
      } catch (error) {
        console.warn('Failed to load device name', error);
        setDeviceName('غير معروف');
      }
    };
    loadDeviceName();
  }, []);

  return deviceName;
}
