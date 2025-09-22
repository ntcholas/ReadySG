// Screens/HomeScreen.js

import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import React, { useEffect, useState } from "react";

// Singapore Location
const Singapore = {
  latitude: 1.3521,
  longitude: 103.8198,
  latitudeDelta: 0.3,
  longitudeDelta: 0.3,
}

export default function HomeScreen() {
  const [showRainfall, setShowRainfall] = useState(false);
  const [showPSI, setShowPSI] = useState(false);
  const [showTemp, setShowTemp] = useState(false);
  const [rainfallData, setRainfallData] = useState([]);
  const [psiData, setPsiData] = useState([]);
  const [tempData, setTempData] = useState([]);

  // Fetching 3 real-time API data from NEA. 
  useEffect(() => {
    // Fetch Rainfall
    fetch("https://api-open.data.gov.sg/v2/real-time/api/rainfall")
      .then(res => res.json())
      .then(json => {
        const readings = json?.data?.readings?.[0]?.data || [];
        const stations = json?.data?.stations || [];
        const data = readings.map(r => {
          const station = stations.find(s => s.id === r.stationId);
          return station?.location ? {
            id: r.stationId,
            value: r.value,
            latitude: station.location.latitude,
            longitude: station.location.longitude,
          } : null;
        }).filter(Boolean);
        setRainfallData(data);
      })
      .catch(err => console.error(err));

    // Fetch PSI
    fetch("https://api-open.data.gov.sg/v2/real-time/api/psi")
      .then(res => res.json())
      .then(json => {
        const regions = json?.data?.regionMetadata || [];
        const readings = json?.data?.items?.[0]?.readings?.psi_twenty_four_hourly || {};
        const data = Object.entries(readings).map(([region, value]) => {
          const loc = regions.find(r => r.name.toLowerCase() === region.toLowerCase());
          return loc?.labelLocation ? {
            region,
            value,
            latitude: loc.labelLocation.latitude,
            longitude: loc.labelLocation.longitude
          } : null;
        }).filter(Boolean);
        setPsiData(data);
      })
      .catch(err => console.error(err));

    // Fetch Temperature
    fetch("https://api-open.data.gov.sg/v2/real-time/api/air-temperature")
      .then(res => res.json())
      .then(json => {
        const readings = json?.data?.readings?.[0]?.data || [];
        const stations = json?.data?.stations || [];
        const data = readings.map(r => {
          const station = stations.find(s => s.id === r.stationId);
          const lat = station?.location?.latitude ?? station?.labelLocation?.latitude;
          const lon = station?.location?.longitude ?? station?.labelLocation?.longitude;
          if (lat && lon) {
            return {
              id: r.stationId,
              value: r.value,
              latitude: lat,
              longitude: lon,
            };
          }
          return null;
        }).filter(Boolean);
        setTempData(data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView 
          style={styles.map} 
          provider={PROVIDER_GOOGLE}
          initialRegion={Singapore}
          zoomEnabled={true}
          scrollEnabled={true} 
          rotateEnabled={true} 
          pitchEnabled={true}
          showsUserLocation
          showsMyLocationButton
        >
          {showRainfall && rainfallData.map(station => (
            <Marker
              key={station.id}
              coordinate={{ latitude: station.latitude, longitude: station.longitude }}
              title={`Rainfall: ${station.value} mm`}
              pinColor="blue"
            />
          ))}

          {showPSI && psiData.map(region => (
            <Marker
              key={region.region}
              coordinate={{ latitude: region.latitude, longitude: region.longitude }}
              title={`${region.region.toUpperCase()} PSI Level: ${region.value}`}
              pinColor="red"
            />
          ))}

          {showTemp && tempData.map(station => (
            <Marker
              key={station.id}
              coordinate={{ latitude: station.latitude, longitude: station.longitude }}
              title={`Temperature: ${station.value} °C`}
              pinColor="yellow"
            />
          ))}
        </MapView>
      </View>

      <View style={styles.overlayContainer}>
        <View style={styles.overlayTitle}>
          <Text style={styles.overlayTitleText}>Toggle Overlay</Text>
        </View>
        <View style={styles.overlayToggles}>
          <TouchableOpacity onPress={() => setShowRainfall(!showRainfall)}>
            <Text style={styles.toggleItem}>{showRainfall ? "☑ Rainfall" : "□ Rainfall"}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowPSI(!showPSI)}>
            <Text style={styles.toggleItem}>{showPSI ? "☑ Air PSI Level" : "□ Air PSI Level"}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowTemp(!showTemp)}>
            <Text style={styles.toggleItem}>{showTemp ? "☑ Temperature" : "□ Temperature"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FBFBFE",
  },

  // Map view
  mapContainer: { 
    flex: 8, 
    alignItems: "center", 
    justifyContent: "center",
  },
  map: { 
    width: "100%", 
    height: "100%",
  },

  // Overlay
  overlayContainer: { 
    flex: 2, 
    flexDirection: "column",
  },
  overlayTitle: { 
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center", 
    paddingTop: 20,
  },
  overlayTitleText: { 
    fontSize: 20, 
    fontWeight: "bold",
  },
  overlayToggles: { 
    flex: 1, 
    flexDirection: "row", 
    justifyContent: "space-around", 
    alignItems: "center", 
    paddingBottom: 20, 
    paddingLeft: 10, 
    paddingRight: 10 ,
  },
  toggleItem: { 
    fontSize: 16,
  },
});
