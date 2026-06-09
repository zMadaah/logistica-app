import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const MOCK_DRIVERS = [
  {
    id: '1',
    name: 'Carlos Silva',
    vehicle: 'Furgão Master • ABC-1234',
    status: 'EM ROTA',
    statusColor: '#007AFF',
    mapX: width * 0.20,
    mapY: height * 0.28,
    lastUpdate: 'Há 2 min',
    deliveries: '4/6 concluídas'
  },
  {
    id: '2',
    name: 'Marcos Souza',
    vehicle: 'Caminhão 3/4 • XYZ-9876',
    status: 'ATRASADO',
    statusColor: '#EA4335',
    mapX: width * 0.60,
    mapY: height * 0.22,
    lastUpdate: 'Há 5 min',
    deliveries: '1/8 concluídas'
  },
  {
    id: '3',
    name: 'Roberto Alves',
    vehicle: 'Fiorino • KKK-55aa',
    status: 'DISPONÍVEL',
    statusColor: '#28A745',
    mapX: width * 0.40,
    mapY: height * 0.38,
    lastUpdate: 'Agora',
    deliveries: '0/0 (Aguardando)'
  },
];

export default function AdminDashboardScreen() {
  const [selectedDriver, setSelectedDriver] = useState(MOCK_DRIVERS[0]);
  const pulseAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 6, duration: 1200, useNativeDriver: false }),
        Animated.timing(pulseAnim, { toValue: 0, duration: 1200, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      
      {/* 1. MAPA DE FUNDO VETORIAL COM ALTO CONTRASTE */}
      <View style={styles.mockMapContainer}>
        
        {/* Parques e Zonas Verdes Grandes */}
        <View style={[styles.mockPark, { top: 120, left: 30, width: 100, height: 80 }]} />
        <View style={[styles.mockPark, { top: 320, right: 20, width: 90, height: 110, backgroundColor: '#E2F0D9' }]} />

        {/* Linhas das Avenidas Principais (Cinza Escuro para aparecer bem) */}
        <View style={[styles.mockHighway, { top: '30%', width: '100%', height: 12 }]} />
        <View style={[styles.mockHighway, { top: '55%', width: '100%', height: 12 }]} />
        <View style={[styles.mockHighway, { left: '55%', width: 12, height: '100%' }]} />
        
        {/* Linhas das Ruas de Bairro */}
        <View style={[styles.mockStreet, { top: '15%', width: '100%' }]} />
        <View style={[styles.mockStreet, { top: '42%', width: '100%' }]} />
        <View style={[styles.mockStreet, { top: '70%', width: '100%' }]} />
        <View style={[styles.mockStreet, { left: '25%', width: 2, height: '100%' }]} />
        <View style={[styles.mockStreet, { left: '80%', width: 2, height: '100%' }]} />

        {/* PINS DOS MOTORISTAS */}
        {MOCK_DRIVERS.map((driver) => {
          const isSelected = driver.id === selectedDriver.id;
          
          return (
            <TouchableOpacity
              key={driver.id}
              style={[
                styles.avatarMarker, 
                { 
                  left: driver.mapX, 
                  top: driver.mapY, 
                  borderColor: driver.statusColor,
                  transform: [{ scale: isSelected ? 1.2 : 1 }]
                }
              ]}
              onPress={() => setSelectedDriver(driver)}
            >
              <Text style={styles.avatarText}>
                {driver.name.split(' ').map(n => n[0]).join('')}
              </Text>
              
              {isSelected && (
                <Animated.View style={[
                  styles.markerPulse, 
                  { 
                    borderColor: driver.statusColor,
                    borderWidth: pulseAnim.interpolate({ inputRange: [0, 6], outputRange: [1, 3] }),
                    margin: pulseAnim.interpolate({ inputRange: [0, 6], outputRange: [0, -6] })
                  }
                ]} />
              )}
              
              <View style={(styles.miniStatusDot, { backgroundColor: driver.statusColor })} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 2. CARD SUPERIOR: MÉTRICAS DA FROTA */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <Text style={styles.metricNumber}>{MOCK_DRIVERS.length}</Text>
          <Text style={styles.metricLabel}>Ativos</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricNumber, { color: '#28A745' }]}>1</Text>
          <Text style={styles.metricLabel}>Livres</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricNumber, { color: '#EA4335' }]}>1</Text>
          <Text style={styles.metricLabel}>Atenção</Text>
        </View>
      </View>

      {/* 3. PAINEL INFERIOR: SELETOR DE MOTORISTAS */}
      <View style={styles.bottomPanel}>
        <Text style={styles.panelTitle}>Monitorando Frota em Tempo Real</Text>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {MOCK_DRIVERS.map((driver) => {
            const isSelected = driver.id === selectedDriver.id;
            return (
              <TouchableOpacity
                key={driver.id}
                style={[styles.driverCard, isSelected && styles.driverCardSelected]}
                onPress={() => setSelectedDriver(driver)}
              >
                <View style={styles.cardHeader}>
                  <View style={[styles.statusBadge, { backgroundColor: driver.statusColor + '20' }]}>
                    <Text style={[styles.statusBadgeText, { color: driver.statusColor }]}>{driver.status}</Text>
                  </View>
                  <Text style={styles.timeText}>{driver.lastUpdate}</Text>
                </View>

                <Text style={styles.driverName}>{driver.name}</Text>
                <Text style={styles.vehicleText}>{driver.vehicle}</Text>
                
                <View style={styles.cardFooter}>
                  <Ionicons name="git-commit-outline" size={16} color="#666" />
                  <Text style={styles.deliveriesText}>{driver.deliveries}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F1EA' },
  
  // Forçamos o contêiner a ocupar estritamente toda a largura e altura da tela de fundo
  mockMapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    backgroundColor: '#F4F1EA',
  },
  
  // Avenidas - Cor de asfalto cinza claro perceptível
  mockHighway: { 
    position: 'absolute', 
    backgroundColor: '#DDD9CE' 
  },
  
  // Ruas finas de bairro
  mockStreet: { 
    position: 'absolute', 
    height: 2, 
    backgroundColor: '#EAE6DB' 
  },
  
  // Parques - Blocos verdes visíveis
  mockPark: { 
    position: 'absolute', 
    backgroundColor: '#D9EAD3', 
    borderRadius: 12 
  },

  // Marcadores de Avatares Flutuantes
  avatarMarker: {
    position: 'absolute',
    backgroundColor: '#1C1C1E',
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10, // Força o Android a renderizar sombras bem visíveis acima do fundo
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  avatarText: { color: 'white', fontWeight: 'bold', fontSize: 13 },
  miniStatusDot: { position: 'absolute', bottom: -2, right: -2, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: 'white' },
  markerPulse: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 24, opacity: 0.6 },

  // Elementos do Dashboard
  metricsContainer: { position: 'absolute', top: 60, left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  metricCard: { flex: 1, backgroundColor: 'white', borderRadius: 12, padding: 12, alignItems: 'center', elevation: 4 },
  metricNumber: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  metricLabel: { fontSize: 11, color: '#8E8E93', fontWeight: '500', marginTop: 2 },
  bottomPanel: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 16, paddingBottom: 24, elevation: 20 },
  panelTitle: { fontSize: 15, fontWeight: '700', color: '#1C1C1E', marginHorizontal: 20, marginBottom: 12 },
  scrollContent: { paddingHorizontal: 16, gap: 12 },
  driverCard: { backgroundColor: '#F8F9FA', width: width * 0.65, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#E5E5EA' },
  driverCardSelected: { borderColor: '#1C1C1E', backgroundColor: '#FFFFFF', elevation: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusBadgeText: { fontSize: 10, fontWeight: '700' },
  timeText: { fontSize: 11, color: '#8E8E93' },
  driverName: { fontSize: 16, fontWeight: '700', color: '#1C1C1E' },
  vehicleText: { fontSize: 12, color: '#8E8E93', marginTop: 2, marginBottom: 12 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 6, borderTopWidth: 1, borderTopColor: '#E5E5EA', paddingTop: 10 },
  deliveriesText: { fontSize: 12, color: '#666', fontWeight: '500' }
});