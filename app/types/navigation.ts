export type RoutePoint = {
  latitude: number;
  longitude: number;
};

export type DestinationKey = 'peclet' | 'folie' | 'summit';

export type DestinationItem = {
  key: DestinationKey;
  title: string;
  description: string;
  coordinate: RoutePoint;
};

export type StepItem = {
  id: number;
  title: string;
  text: string;
};

export type RouteConfig = {
  title: string;
  subtitle?: string;
  coordinates: RoutePoint[];
  steps: StepItem[];
};