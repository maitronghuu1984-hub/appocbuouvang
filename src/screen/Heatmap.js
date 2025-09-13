// src/screen/Heatmap.js
import MapView, { PROVIDER_GOOGLE, Heatmap } from "react-native-maps";
import { View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { fDatabase } from "../firebase"; // đảm bảo file firebase đã export fDatabase

export const HeatmapScreen = () => {
  const [points, setPoints] = useState([]);

  useEffect(() => {
    const unsub = onValue(ref(fDatabase, `datadrone`), (snap) => {
      const val = snap.val() || {};
      const raw = Object.values(val).map((d) => ({
        latitude: d.lat,
        longitude: d.long,
        weight: Math.max(1, Number(d.count) || 1),
        ts: d.ts,
      }));
      setPoints(binPoints(raw, 0.0001)); // ~11m
    });
    return () => unsub();
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: 9.661340,
          longitude: 105.524829,
           
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {points.length > 0 && (
          <Heatmap
            points={points}
            radius={35}
            opacity={0.7}
            gradient={{
              colors: ["#00ffffff", "#00e6ff", "#00b2ff", "#ffb200", "#ff0000"],
              startPoints: [0.01, 0.25, 0.5, 0.75, 1.0],
              colorMapSize: 256,
            }}
          />
        )}
      </MapView>
    </View>
  );
}

// Gom điểm theo ô lưới để cộng dồn weight
function binPoints(arr, cell = 0.0001) {
  const m = new Map();
  for (const p of arr) {
    const key = `${Math.round(p.latitude / cell)}_${Math.round(
      p.longitude / cell
    )}`;
    const got = m.get(key);
    if (!got) m.set(key, { lat: p.latitude, long: p.longitude, w: p.weight || 1, c: 1 });
    else {
      got.w += p.weight || 1;
      got.c += 1;
    }
  }
  return [...m.values()].map((v) => ({
    latitude: v.lat,
    longitude: v.long,
    weight: v.w,
  }));
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});
