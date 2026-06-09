import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    // Permissões ainda estão carregando
    return <View style={styles.center} />;
  }

  if (!permission.granted) {
    // Permissão não foi concedida ainda
    return (
      <View style={styles.center}>
        <Text style={{ textAlign: 'center', marginBottom: 10 }}>Precisamos da sua permissão para abrir a câmera</Text>
        <Button onPress={requestPermission} title="Conceder Permissão" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'ean13', 'code128'],
        }}
        onBarcodeScanned={({ data }) => {
          if (scanned) return;
          setScanned(true);
          Alert.alert('Sucesso!', `Código lido: ${data}`, [
            { text: 'OK', onPress: () => setScanned(false) }
          ]);
        }}
      />
      <View style={styles.overlay}>
        <Text style={styles.scanText}>Aponte para o código do pacote</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  overlay: { position: 'absolute', bottom: 50, left: 0, right: 0, alignItems: 'center' },
  scanText: { color: 'white', backgroundColor: 'rgba(0,0,0,0.7)', padding: 10, borderRadius: 5, overflow: 'hidden' }
});