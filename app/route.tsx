import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { routesByDestination } from './data/routes';
import { DestinationKey, StepItem } from './types/navigation';

export default function RouteScreen() {
  const { destination } = useLocalSearchParams<{ destination?: string }>();

  const selectedKey: DestinationKey =
    destination === 'folie' || destination === 'summit' || destination === 'peclet'
      ? destination
      : 'peclet';

  const routeData = useMemo(() => {
    return routesByDestination[selectedKey];
  }, [selectedKey]);

  const [activeStepIndex, setActiveStepIndex] = useState(1);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    setActiveStepIndex(1);
    setIsSimulating(false);
  }, [selectedKey]);

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= routeData.steps.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating, routeData.steps.length]);

  useEffect(() => {
    if (activeStepIndex >= routeData.steps.length) {
      setIsSimulating(false);
    }
  }, [activeStepIndex, routeData.steps.length]);

  const goToNextStep = () => {
    if (activeStepIndex < routeData.steps.length) {
      setActiveStepIndex((prev) => prev + 1);
    }
  };

  const resetSteps = () => {
    setActiveStepIndex(1);
    setIsSimulating(false);
  };

  const renderStep = (step: StepItem, index: number) => {
    const stepNumber = index + 1;
    const isDone = stepNumber < activeStepIndex;
    const isActive = stepNumber === activeStepIndex;
    const isTodo = stepNumber > activeStepIndex;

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

    if (isTodo) {
      return (
        <View key={step.id} style={styles.step}>
          <Text style={styles.stepNumberMuted}>{stepNumber}</Text>
          <View style={styles.stepTextWrap}>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepText}>{step.text}</Text>
          </View>
        </View>
      );
    }

    return null;
  };

  const isFinished = activeStepIndex >= routeData.steps.length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.title}>{routeData.title}</Text>
        <Text style={styles.subtitle}>{routeData.subtitle ?? ''}</Text>
      </View>

      <View style={styles.mapBox}>
        <Text style={styles.mapText}>Route preview</Text>
        <Text style={styles.mapSubText}>Simulation mode for demo development</Text>
      </View>

      <ScrollView style={styles.stepsContainer} contentContainerStyle={styles.stepsContent}>
        <Text style={styles.stepsTitle}>Steps</Text>
        {routeData.steps.map((step, index) => renderStep(step, index))}
      </ScrollView>

      {isFinished ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneText}>Navigation complete</Text>
        </View>
      ) : null}

      <TouchableOpacity
        style={styles.button}
        onPress={() => setIsSimulating((prev) => !prev)}
      >
        <Text style={styles.buttonText}>
          {isSimulating ? 'Pause Auto Simulation' : 'Start Auto Simulation'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={goToNextStep}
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
        onPress={() => router.push(`/map?destination=${selectedKey}`)}
      >
        <Text style={styles.secondaryButtonText}>Back to Live Map</Text>
      </TouchableOpacity>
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
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 15,
    color: '#C7D6E5',
    marginTop: 6,
  },
  mapBox: {
    height: 180,
    backgroundColor: '#163246',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  mapText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  mapSubText: {
    fontSize: 14,
    color: '#A9C1D3',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  stepsContainer: {
    flex: 1,
  },
  stepsContent: {
    paddingBottom: 20,
  },
  stepsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#163246',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  stepActive: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#214761',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#4DA8FF',
  },
  stepDone: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#163246',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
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
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  stepText: {
    fontSize: 14,
    color: '#C7D6E5',
  },
  button: {
    backgroundColor: '#4DA8FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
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
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#35556D',
  },
  secondaryButtonText: {
    color: '#DDEAF5',
    fontSize: 16,
    fontWeight: '600',
  },
  doneBox: {
    backgroundColor: '#123B2A',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#45D483',
  },
  doneText: {
    color: '#B9F2D0',
    textAlign: 'center',
    fontWeight: '700',
  },
});