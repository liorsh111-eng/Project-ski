import * as Location from 'expo-location';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

type DestinationKey = 'peclet' | 'folie' | 'summit';

type RoutePoint = {
  latitude: number;
  longitude: number;
};

type StepItem = {
  id: number;
  title: string;
  text: string;
};

type DestinationItem = {
  key: DestinationKey;
  title: string;
  description: string;
  coordinate: RoutePoint;
};

type SkiRun = {
  id: string;
  color: 'green' | 'blue' | 'red';
  coordinates: RoutePoint[];
};

export default function MapScreen() {
  const { destination } = useLocalSearchParams<{ destination?: string }>();

  const [selectedKey, setSelectedKey] = useState<DestinationKey>('peclet');
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(1);

  useEffect(() => {
    if (destination === 'peclet' || destination === 'folie' || destination === 'summit') {
      setSelectedKey(destination);
    }
  }, [destination]);

  useEffect(() => {
    setActiveStepIndex(1);
  }, [selectedKey]);

  useEffect(() => {
    const getLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
          setPermissionDenied(true);
          setLoading(false);
          return;
        }

        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    getLocation();
  }, []);

  const destinations: DestinationItem[] = [
    {
      key: 'peclet',
      title: 'Péclet Funitel',
      description: 'Main lift access',
      coordinate: { latitude: 45.2998, longitude: 6.5799 },
    },
    {
      key: 'folie',
      title: 'La Folie Douce',
      description: 'Restaurant / après-ski',
      coordinate: { latitude: 45.2968, longitude: 6.5809 },
    },
    {
      key: 'summit',
      title: 'VT Summit Area',
      description: 'Upper ski area point',
      coordinate: { latitude: 45.3041, longitude: 6.5848 },
    },
  ];

  const skiRuns: SkiRun[] = [
    {
      id: 'run-blue',
      color: 'blue',
      coordinates: [
        { latitude: 45.3041, longitude: 6.5848 },
        { latitude: 45.3025, longitude: 6.5838 },
        { latitude: 45.3009, longitude: 6.5826 },
        { latitude: 45.2996, longitude: 6.5810 },
      ],
    },
    {
      id: 'run-green',
      color: 'green',
      coordinates: [
        { latitude: 45.2998, longitude: 6.5799 },
        { latitude: 45.2988, longitude: 6.5804 },
        { latitude: 45.2978, longitude: 6.5807 },
        { latitude: 45.2968, longitude: 6.5809 },
      ],
    },
    {
      id: 'run-red',
      color: 'red',
      coordinates: [
        { latitude: 45.3041, longitude: 6.5848 },
        { latitude: 45.3031, longitude: 6.5840 },
        { latitude: 45.3020, longitude: 6.5830 },
        { latitude: 45.3008, longitude: 6.5818 },
      ],
    },
  ];

  const routeData = useMemo(() => {
    const routes: Record<
      DestinationKey,
      {
        title: string;
        coordinates: RoutePoint[];
        steps: StepItem[];
      }
    > = {
      peclet: {
        title: 'Route to Péclet Funitel',
        coordinates: [
          { latitude: 45.3041, longitude: 6.5848 },
          { latitude: 45.3024, longitude: 6.5839 },
          { latitude: 45.3008, longitude: 6.5828 },
          { latitude: 45.2998, longitude: 6.5799 },
        ],
        steps: [
          { id: 1, title: 'Start from current location', text: 'Confirm your position on the map' },
          { id: 2, title: 'Ski on Blue Run 12', text: 'Follow the blue piste downhill' },
          { id: 3, title: 'Take Chairlift Cairn', text: 'Go up toward the lift area' },
          { id: 4, title: 'Arrive at Péclet Funitel', text: 'Destination reached' },
        ],
      },
      folie: {
        title: 'Route to La Folie Douce',
        coordinates: [
          { latitude: 45.2998, longitude: 6.5799 },
          { latitude: 45.2988, longitude: 6.5804 },
          { latitude: 45.2978, longitude: 6.5807 },
          { latitude: 45.2968, longitude: 6.5809 },
        ],
        steps: [
          { id: 1, title: 'Start from current location', text: 'Confirm your position on the map' },
          { id: 2, title: 'Ski on Green Village', text: 'Take the easier connecting run' },
          { id: 3, title: 'Enter restaurant zone', text: 'Follow the access signs' },
          { id: 4, title: 'Arrive at La Folie Douce', text: 'Destination reached' },
        ],
      },
      summit: {
        title: 'Route to VT Summit Area',
        coordinates: [
          { latitude: 45.3002, longitude: 6.5809 },
          { latitude: 45.3015, longitude: 6.5820 },
          { latitude: 45.3028, longitude: 6.5834 },
          { latitude: 45.3041, longitude: 6.5848 },
        ],
        steps: [
          { id: 1, title: 'Start from current location', text: 'Confirm your position on the map' },
          { id: 2, title: 'Ski on Red Glacier', text: 'Follow the steeper route uphill area' },
          { id: 3, title: 'Take Summit Express', text: 'Ride the gondola to the upper section' },
          { id: 4, title: 'Arrive at VT Summit Area', text: 'Destination reached' },
        ],
      },
    };

    return routes[selectedKey];
  }, [selectedKey]);

  const selectedDestination = destinations.find((item) => item.key === selectedKey);
  const currentStep = routeData.steps[activeStepIndex - 1] ?? null;
  const isFinished = activeStepIndex > routeData.steps.length;

  const nextStep = () => {
    if (activeStepIndex <= routeData.steps.length) {
      setActiveStepIndex((prev) => prev + 1);
    }
  };

  const initialRegion = {
    latitude: 45.3003,
    longitude: 6.5822,
    latitudeDelta: 0.018,
    longitudeDelta: 0.018,
  };

  const getRunColor = (color: SkiRun['color']) => {
    if (color === 'green') return '#45D483';
    if (color === 'blue') return '#4DA8FF';
    return '#FF5A5F';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Val Thorens Ski Area</Text>
      <Text style={styles.subtitle}>{routeData.title}</Text>

      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={initialRegion}
          showsUserLocation
          mapType="terrain"
          showsCompass={false}
        >
          {skiRuns.map((run) => (
            <Polyline
              key={run.id}
              coordinates={run.coordinates}
              strokeWidth={3}
              strokeColor={getRunColor(run.color)}
            />
          ))}

          <Polyline
            coordinates={routeData.coordinates}
            strokeWidth={6}
            strokeColor="#00E0FF"
          />

          {destinations.map((item) => (
            <Marker
              key={item.key}
              coordinate={item.coordinate}
              title={item.title}
              description={item.description}
              pinColor={item.key === selectedKey ? 'green' : 'red'}
              onPress={() => setSelectedKey(item.key)}
            />
          ))}
        </MapView>
      </View>

      <View style={styles.panel}>
        {loading ? (
          <View style={styles.infoBox}>
            <ActivityIndicator />
            <Text style={styles.infoText}> Loading location...</Text>
          </View>
        ) : permissionDenied ? (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>Location permission was denied.</Text>
          </View>
        ) : null}

        {selectedDestination ? (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Selected destination</Text>
            <Text style={styles.cardTitle}>{selectedDestination.title}</Text>
            <Text style={styles.cardText}>{selectedDestination.description}</Text>
          </View>
        ) : null}

        {!isFinished && currentStep ? (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Current step</Text>
            <Text style={styles.cardTitle}>{currentStep.title}</Text>
            <Text style={styles.cardText}>{currentStep.text}</Text>
          </View>
        ) : (
          <View style={styles.doneCard}>
            <Text style={styles.doneText}>Navigation complete</Text>
          </View>
        )}

        <TouchableOpacity style={styles.button} onPress={nextStep}>
          <Text style={styles.buttonText}>Next Step</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/destination')}
        >
          <Text style={styles.secondaryButtonText}>Choose Another Destination</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1E2D',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#C7D6E5',
    marginTop: 4,
    marginBottom: 12,
  },
  mapContainer: {
    height: '42%',
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 14,
  },
  map: {
    flex: 1,
  },
  panel: {
    flex: 1,
    backgroundColor: '#163246',
    borderRadius: 22,
    padding: 18,
  },
  infoBox: {
    marginBottom: 12,
  },
  infoText: {
    color: '#DDEAF5',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#214761',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#4DA8FF',
  },
  cardLabel: {
    fontSize: 13,
    color: '#9FCCF5',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: '#DDEAF5',
  },
  doneCard: {
    backgroundColor: '#123B2A',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#45D483',
  },
  doneText: {
    color: '#B9F2D0',
    fontWeight: '700',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4DA8FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#062033',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#163246',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#35556D',
  },
  secondaryButtonText: {
    color: '#DDEAF5',
    fontSize: 16,
    fontWeight: '600',
  },
});