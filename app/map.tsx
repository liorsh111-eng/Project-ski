import * as Location from 'expo-location';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

import { destinations } from './data/destinations';
import { routesByDestination } from './data/routes';
import { DestinationKey, StepItem } from './types/navigation';
type UserLocation = {
  latitude: number;
  longitude: number;
};

export default function MapScreen() {
  const { destination } = useLocalSearchParams<{ destination?: string }>();

  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [selectedKey, setSelectedKey] = useState<DestinationKey>('peclet');
  const [activeStepIndex, setActiveStepIndex] = useState(1);
  const [showSteps, setShowSteps] = useState(true);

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

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        setUserLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      } catch (error) {
        console.log('Location error:', error);
      } finally {
        setLoading(false);
      }
    };

    getLocation();
  }, []);

  const routeData = useMemo(() => {
    return routesByDestination[selectedKey];
  }, [selectedKey]);

  const selectedDestination = destinations.find((item) => item.key === selectedKey);

  const initialRegion = userLocation
    ? {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : {
        latitude: 45.2977,
        longitude: 6.5832,
        latitudeDelta: 0.04,
        longitudeDelta: 0.04,
      };

  const currentStep = routeData.steps[activeStepIndex - 1] ?? null;
  const isFinished = activeStepIndex > routeData.steps.length;

  const nextStep = () => {
    if (activeStepIndex <= routeData.steps.length) {
      setActiveStepIndex((prev) => prev + 1);
    }
  };

  const resetSteps = () => {
    setActiveStepIndex(1);
  };

  const renderStep = (step: StepItem, index: number) => {
    const stepNumber = index + 1;
    const isDone = stepNumber < activeStepIndex;
    const isActive = stepNumber === activeStepIndex;

    if (isDone) {
      return (
        <View key={step.id} style={styles.stepDone}>
          <Text style={styles.check}>✓</Text>
          <View style={styles.stepTextWrap}>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepText}>{step.text}</Text>
          </View>
        </View>
      );
    }

    if (isActive) {
      return (
        <View key={step.id} style={styles.stepActive}>
          <Text style={styles.stepNumber}>{stepNumber}</Text>
          <View style={styles.stepTextWrap}>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepText}>{step.text}</Text>
          </View>
        </View>
      );
    }

    return (
      <View key={step.id} style={styles.step}>
        <Text style={styles.stepNumberMuted}>{stepNumber}</Text>
        <View style={styles.stepTextWrap}>
          <Text style={styles.stepTitle}>{step.title}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.title}>Val Thorens Map</Text>
        <Text style={styles.subtitle}>{routeData.title}</Text>
      </View>

      <View style={styles.mapContainer}>
        <MapView style={styles.map} initialRegion={initialRegion} showsUserLocation>
          <Marker
            coordinate={{ latitude: 45.2977, longitude: 6.5832 }}
            title="Val Thorens"
            description="Demo base point"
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

          <Polyline
            coordinates={routeData.coordinates}
            strokeWidth={4}
            strokeColor="#4DA8FF"
          />
        </MapView>
      </View>

      <View style={styles.panel}>
        {loading ? (
          <View style={styles.centerRow}>
            <ActivityIndicator />
            <Text style={styles.panelText}> Getting your location...</Text>
          </View>
        ) : permissionDenied ? (
          <Text style={styles.panelText}>Location permission was denied.</Text>
        ) : userLocation ? (
          <>
            <Text style={styles.panelTitle}>Your location is active</Text>
            <Text style={styles.panelText}>
              Latitude: {userLocation.latitude.toFixed(5)}
              {'\n'}
              Longitude: {userLocation.longitude.toFixed(5)}
            </Text>
          </>
        ) : (
          <Text style={styles.panelText}>Could not get your location.</Text>
        )}

        {selectedDestination ? (
          <View style={styles.destinationBox}>
            <Text style={styles.destinationLabel}>Selected destination</Text>
            <Text style={styles.destinationTitle}>{selectedDestination.title}</Text>
            <Text style={styles.destinationText}>{selectedDestination.description}</Text>
          </View>
        ) : null}

        {!isFinished && currentStep ? (
          <View style={styles.currentStepBox}>
            <Text style={styles.currentStepLabel}>Current step</Text>
            <Text style={styles.currentStepTitle}>{currentStep.title}</Text>
            <Text style={styles.currentStepText}>{currentStep.text}</Text>
          </View>
        ) : (
          <View style={styles.finishedBox}>
            <Text style={styles.finishedText}>Navigation complete</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => setShowSteps((prev) => !prev)}
        >
          <Text style={styles.buttonText}>
            {showSteps ? 'Hide Steps' : 'Show Steps'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={nextStep}
        >
          <Text style={styles.secondaryButtonText}>Next Step</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={resetSteps}
        >
          <Text style={styles.secondaryButtonText}>Reset Steps</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/destination')}
        >
          <Text style={styles.secondaryButtonText}>Choose Destination Screen</Text>
        </TouchableOpacity>

        {showSteps ? (
          <View style={styles.stepsWrap}>
            <Text style={styles.stepsTitle}>Route Steps</Text>
            {routeData.steps.map(renderStep)}
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1E2D',
    padding: 20,
  },
  header: {
    marginTop: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#C7D6E5',
    marginTop: 6,
  },
  mapContainer: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  map: {
    flex: 1,
  },
  panel: {
    backgroundColor: '#163246',
    borderRadius: 20,
    padding: 20,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  panelText: {
    fontSize: 15,
    color: '#DDEAF5',
    marginBottom: 16,
  },
  centerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  destinationBox: {
    backgroundColor: '#214761',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#4DA8FF',
  },
  destinationLabel: {
    fontSize: 13,
    color: '#9FCCF5',
    marginBottom: 4,
  },
  destinationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  destinationText: {
    fontSize: 14,
    color: '#DDEAF5',
  },
  currentStepBox: {
    backgroundColor: '#214761',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#4DA8FF',
  },
  currentStepLabel: {
    fontSize: 13,
    color: '#9FCCF5',
    marginBottom: 4,
  },
  currentStepTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  currentStepText: {
    fontSize: 14,
    color: '#DDEAF5',
  },
  finishedBox: {
    backgroundColor: '#123B2A',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#45D483',
  },
  finishedText: {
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
    marginBottom: 10,
  },
  secondaryButtonText: {
    color: '#DDEAF5',
    fontSize: 16,
    fontWeight: '600',
  },
  stepsWrap: {
    marginTop: 8,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1B3A4F',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
  },
  stepActive: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#214761',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#4DA8FF',
  },
  stepDone: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#163246',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#45D483',
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: '#45D483',
    color: '#062033',
    fontWeight: '700',
    marginRight: 12,
    overflow: 'hidden',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: '#4DA8FF',
    color: '#062033',
    fontWeight: '700',
    marginRight: 12,
    overflow: 'hidden',
  },
  stepNumberMuted: {
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: '#406178',
    color: '#DDEAF5',
    fontWeight: '700',
    marginRight: 12,
    overflow: 'hidden',
  },
  stepTextWrap: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  stepText: {
    fontSize: 13,
    color: '#C7D6E5',
  },
});