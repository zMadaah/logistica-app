import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetalhesScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header Fictício */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manifesto #48920</Text>
      </View>

      {/* Card de Resumo de Carga */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Resumo do Carregamento</Text>
        <View style={styles.infoRow}>
          <Ionicons name="scale" size={20} color="#666" />
          <Text style={styles.infoText}>Peso Total: <Text style={styles.bold}>1,450 kg</Text></Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="layers" size={20} color="#666" />
          <Text style={styles.infoText}>Volumes: <Text style={styles.bold}>12 Paletes</Text></Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="time" size={20} color="#666" />
          <Text style={styles.infoText}>Janela de Coleta: <Text style={styles.bold}>Até às 16:00</Text></Text>
        </View>
      </View>

      {/* Linha do Tempo Logística */}
      <Text style={styles.blockTitle}>Itinerário da Viagem</Text>

      <View style={styles.timelineItem}>
        <View style={styles.timelineLeft}>
          <View style={[styles.dot, { backgroundColor: '#28A745' }]} />
          <View style={styles.line} />
        </View>
        <View style={styles.timelineRight}>
          <Text style={styles.placeTitle}>Origem - CD Norte</Text>
          <Text style={styles.placeSubtitle}>Rua das Cargas, 400 - SP</Text>
        </View>
      </View>

      <View style={styles.timelineItem}>
        <View style={styles.timelineLeft}>
          <View style={[styles.dot, { backgroundColor: '#007AFF' }]} />
        </View>
        <View style={styles.timelineRight}>
          <Text style={styles.placeTitle}>Destino - Cliente Final</Text>
          <Text style={styles.placeSubtitle}>Av. Paulista, 1000 - SP</Text>
        </View>
      </View>

      {/* Ação de Iniciar */}
      <TouchableOpacity style={styles.successButton} onPress={() => router.push('/scanner')}>
        <Ionicons name="barcode" size={22} color="white" />
        <Text style={styles.successButtonText}>Validar Código de Barras</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 20, marginBottom: 24 },
  backButton: { backgroundColor: 'white', padding: 8, borderRadius: 12, elevation: 2 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 18, elevation: 3, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E', marginBottom: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  infoText: { fontSize: 15, color: '#444' },
  bold: { fontWeight: '600', color: '#000' },
  blockTitle: { fontSize: 16, fontWeight: '700', color: '#8E8E93', marginBottom: 16, uppercase: true },
  timelineItem: { flexDirection: 'row', minHeight: 60 },
  timelineLeft: { alignItems: 'center', marginRight: 14, width: 20 },
  dot: { width: 14, height: 14, borderRadius: 7 },
  line: { width: 2, flex: 1, backgroundColor: '#E5E5EA', my: 4 },
  timelineRight: { flex: 1, paddingTop: -2 },
  placeTitle: { fontSize: 16, fontWeight: '600', color: '#1C1C1E' },
  placeSubtitle: { fontSize: 14, color: '#8E8E93', marginBottom: 16 },
  successButton: { backgroundColor: '#28A745', flexDirection: 'row', height: 54, borderRadius: 12, justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 20, elevation: 3 },
  successButtonText: { color: 'white', fontSize: 16, fontWeight: '600' }
});