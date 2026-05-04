export interface Pollutant {
  name: string;
  value: string | number;
  unit: string;
}

export interface WaterReport {
  city: string;
  country: string;
  wqi: number;
  pollutants: Pollutant[];
}

export interface WaterDetail {
  parameter: string;
  value: number;
  status: string;
  source: string;
}