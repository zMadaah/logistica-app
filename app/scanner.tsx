import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function ScannerScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [statusText, setStatusText] = useState('Aproxime o código de barras da carga');

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  // Função disparada ao ler o código (Simulada ou Real)
  const handleBarcodeScanned = ({ type, data }: { type: string; data: string }) => {
    if (scanned) return;
    setScanned(true);
    setStatusText(`Sucesso! NF: ${data}`);
    
    // Simula uma pequena vibração/espera e volta para a tela anterior com sucesso
    setTimeout(() => {
      router.back();
    }, 2000);
  };

  if (!permission) {
    return <View style={styles.center}><Text>Carregando permissões...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>Precisamos de acesso à câmera para escanear.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Câmera Nativa */}
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "code128"], // Tipos comuns em notas fiscais e etiquetas
        }}
      >
        {/* Máscara Visual do Scanner (Alvo central) */}
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="white" />
          </TouchableOpacity>

          <View style={styles.unfocusedContainer} />
          
          <View style={styles.middleContainer}>
            <View style={styles.unfocusedContainer} />
            {/* Quadrado do Alvo */}
            <View style={styles.focusedContainer}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              
              {/* Linha vermelha piscante de leitura */}
              <View style={styles.scanLine} />
            </View>
            <View style={styles.unfocusedContainer} />
          </View>

          <View style={styles.unfocusedContainer}>
            <Text style={styles.scanInstruction}>{statusText}</Text>
            
            {scanned && (
              <TouchableOpacity style={styles.resetButton} onPress={() => { setScanned(false); setStatusText('Aproxime o código...'); }}>
                <Text style={styles.resetButtonText}>Escanear Novamente</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  permissionText: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
  button: { backgroundColor: '#1C1C1E', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  buttonText: { color: 'white', fontWeight: '600' },
  
  // Layout da máscara escura sobre a câmera
  overlay: { flex: 1 },
  unfocusedContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  middleContainer: { flexDirection: 'row', height: 240 },
  focusedContainer: { width: 240, height: 240, position: 'relative' },
  
  closeButton: { position: 'absolute', top: 50, left: 20, zIndex: 10, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 25 },
  scanInstruction: { color: 'white', fontSize: 16, fontWeight: '500', textAlign: 'center', marginTop: 10 },
  
  // Linha vermelha simulando o laser do leitor
  scanLine: { position: 'absolute', left: 10, right: 10, top: '50%', height: 2, backgroundColor: '#EA4335' },
  
  // Cantos do quadrado do scanner
  corner: { position: 'absolute', width: 20, height: 20, borderColor: '#007AFF', borderWidth: 4 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  
  resetButton: { backgroundColor: 'white', marginTop: 15, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  resetButtonText: { color: '#1C1C1E', fontWeight: '600' }
});