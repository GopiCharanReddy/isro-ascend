import { useState, useEffect, useCallback, useRef } from 'react';

export interface TelemetryData {
  altitude: number;
  speed: number;
  distance: number;
  battery: number;
  isArmed: boolean;
  confidence: number;
  areaScanned: number;
  pitch: number;
  roll: number;
}

const DEFAULT_TELEMETRY: TelemetryData = {
  altitude: 0,
  speed: 0,
  distance: 0,
  battery: 11.1,
  isArmed: false,
  confidence: 0,
  areaScanned: 0,
  pitch: 0,
  roll: 0,
};

export function useWebSocket(url: string) {
  const [data, setData] = useState<TelemetryData>(DEFAULT_TELEMETRY);
  const [connected, setConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => setConnected(true);
      ws.onclose = () => setConnected(false);
      ws.onerror = () => setConnected(false);

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          setData((prev) => ({ ...prev, ...payload }));
        } catch {
          // ignore malformed messages
        }
      };

      return () => ws.close();
    } catch {
      // WebSocket connection failed, use simulated data
      setConnected(false);
    }
  }, [url]);

  return { data, connected };
}

// Simulated telemetry for demo purposes
export function useSimulatedTelemetry() {
  const [data, setData] = useState<TelemetryData>({
    altitude: 45.2,
    speed: 12.8,
    distance: 234,
    battery: 11.1,
    isArmed: true,
    confidence: 87,
    areaScanned: 64,
    pitch: 2.1,
    roll: -0.8,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        altitude: Math.max(0, prev.altitude + (Math.random() - 0.48) * 2),
        speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 1.5),
        distance: Math.max(0, prev.distance + (Math.random() - 0.3) * 3),
        battery: Math.max(9.0, prev.battery - Math.random() * 0.002),
        confidence: Math.min(100, Math.max(60, prev.confidence + (Math.random() - 0.45) * 3)),
        areaScanned: Math.min(100, prev.areaScanned + Math.random() * 0.15),
        pitch: prev.pitch + (Math.random() - 0.5) * 0.5,
        roll: prev.roll + (Math.random() - 0.5) * 0.3,
      }));
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return { data, connected: true };
}
