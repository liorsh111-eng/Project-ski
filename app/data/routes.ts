import { DestinationKey, RouteConfig } from '../types/navigation';

export const routesByDestination: Record<DestinationKey, RouteConfig> = {
  peclet: {
    title: 'Route to Péclet Funitel',
    subtitle: 'Lift station route',
    coordinates: [
      { latitude: 45.2977, longitude: 6.5832 },
      { latitude: 45.2992, longitude: 6.586 },
      { latitude: 45.301, longitude: 6.5885 },
    ],
    steps: [
      { id: 1, title: 'Start from your current location', text: 'Position confirmed on the map' },
      { id: 2, title: 'Ski on Blue Run 12', text: 'Continue for about 350 meters' },
      { id: 3, title: 'Take Chairlift Cairn', text: 'Ride up to the next station' },
      { id: 4, title: 'Arrive at Péclet Funitel', text: 'Destination reached' },
    ],
  },
  folie: {
    title: 'Route to La Folie Douce',
    subtitle: 'Restaurant / après-ski route',
    coordinates: [
      { latitude: 45.2977, longitude: 6.5832 },
      { latitude: 45.2968, longitude: 6.5862 },
      { latitude: 45.2958, longitude: 6.589 },
    ],
    steps: [
      { id: 1, title: 'Start from your current location', text: 'Position confirmed on the map' },
      { id: 2, title: 'Ski on Green Run Village', text: 'Continue downhill for about 250 meters' },
      { id: 3, title: 'Turn toward the restaurant area', text: 'Follow the marked ski access path' },
      { id: 4, title: 'Arrive at La Folie Douce', text: 'Destination reached' },
    ],
  },
  summit: {
    title: 'Route to VT Summit Area',
    subtitle: 'Top ski area point',
    coordinates: [
      { latitude: 45.2977, longitude: 6.5832 },
      { latitude: 45.3005, longitude: 6.5858 },
      { latitude: 45.3032, longitude: 6.5905 },
    ],
    steps: [
      { id: 1, title: 'Start from your current location', text: 'Position confirmed on the map' },
      { id: 2, title: 'Ski on Red Run Glacier', text: 'Continue for about 400 meters' },
      { id: 3, title: 'Take Gondola Summit Express', text: 'Ride to the upper station' },
      { id: 4, title: 'Arrive at VT Summit Area', text: 'Destination reached' },
    ],
  },
};