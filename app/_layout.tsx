import * as Location from 'expo-location';
import { Stack } from 'expo-router';
import * as TaskManager from 'expo-task-manager';
import { useEffect } from 'react';

const BACKGROUND_LOCATION_TASK = 'background-delivery-location-task';

// Task registrada fora do componente para rodar em segundo plano
TaskManager.defineTask(BACKGROUND_LOCATION_TASK, ({ data, error }: any) => {
  if (error) {
    console.error('Erro na task de localização em background:', error);
    return;
  }
  if (data) {
    const { locations } = data;
    // Aqui você enviaria a localização para a sua API / Banco de dados
    console.log('Localização recebida em Background:', locations[0].coords);
  }
});

export default function RootLayout() {
  useEffect(() => {
    const startBackgroundTracking = async () => {
      const { status: foreground } = await Location.requestForegroundPermissionsAsync();
      if (foreground !== 'granted') return;

      const { status: background } = await Location.requestBackgroundPermissionsAsync();
      if (background === 'granted') {
        await Location.startLocationUpdatesAsync(BACKGROUND_LOCATION_TASK, {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 10000, // 10 segundos
          distanceInterval: 10, // 10 metros
          foregroundService: {
            notificationTitle: "Rastreamento Ativo",
            notificationBody: "Sua rota de entrega está sendo monitorada.",
          },
        });
      }
    };

    startBackgroundTracking();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="detalhes" options={{ presentation: 'modal', title: 'Detalhes da Carga' }} />
    </Stack>
  );
}