// Screens/AlertsScreen.js

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity } from "react-native";
import * as Notifications from "expo-notifications";

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function AlertsScreen() {
  const [rainfallData, setRainfallData] = useState([]);
  const [psiData, setPsiData] = useState({ readings: {}, timestamp: "" });
  const [airTempData, setAirTempData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Critical");

  // Guidance messages for critical conditions
  const guidanceMessages = {
    rainfall: "⚠️ Heavy rainfall detected. Stay indoors and avoid flooded areas.",
    psi: "⚠️ PSI levels are high. Limit outdoor activities and wear a mask if needed.",
    airTemp: "⚠️ High temperature detected. Stay hydrated and avoid outdoor activities.",
  };

  // Fetch real-time data from NEA
  useEffect(() => {
    const fetchRainfall = async () => {
      try {
        const res = await fetch("https://api-open.data.gov.sg/v2/real-time/api/rainfall");
        const json = await res.json();
        const readings = json?.data?.readings?.[0]?.data || [];
        const timestamp = json?.data?.readings?.[0]?.timestamp || "";
        setRainfallData(readings.map((d) => ({ ...d, timestamp })));
      } catch (e) {
        console.error("Rainfall fetch error:", e);
        setRainfallData([]);
      }
    };

    const fetchPsi = async () => {
      try {
        const res = await fetch("https://api-open.data.gov.sg/v2/real-time/api/psi");
        const json = await res.json();
        const readings = json?.data?.items?.[0]?.readings?.psi_twenty_four_hourly || {};
        const timestamp = json?.data?.items?.[0]?.timestamp || "";
        setPsiData({ readings, timestamp });
      } catch (e) {
        console.error("PSI fetch error:", e);
        setPsiData({ readings: {}, timestamp: "" });
      }
    };

    const fetchAirTemp = async () => {
      try {
        const res = await fetch("https://api-open.data.gov.sg/v2/real-time/api/air-temperature");
        const json = await res.json();
        const readings = json?.data?.readings?.[0]?.data || [];
        const timestamp = json?.data?.readings?.[0]?.timestamp || "";
        setAirTempData(readings.map((d) => ({ ...d, timestamp })));
      } catch (e) {
        console.error("Air temp fetch error:", e);
        setAirTempData([]);
      }
    };

    const fetchAll = async () => {
      setLoading(true);
      await Promise.all([fetchRainfall(), fetchPsi(), fetchAirTemp()]);
      setLoading(false);
    };

    fetchAll();
  }, []);

  const Card = ({ title, subtitle, value }) => (
    <View style={[styles.card, subtitle && styles.cardWithSubtitle]}>
      <Text style={styles.cardTitle}>{title}</Text>
      {subtitle && <Text style={styles.cardSubtitle}>{subtitle}</Text>}
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );

  // Critical thresholds
  const getCriticalRainfall = () => rainfallData.filter((d) => d.value > 50);
  const getCriticalPsi = () =>
    Object.fromEntries(
      Object.entries(psiData.readings || {}).filter(([_, value]) => value > 100)
    );
  const getCriticalAirTemp = () => airTempData.filter((d) => d.value > 37);

  const renderData = () => {
    const rainfallToShow =
      activeFilter === "Critical" ? getCriticalRainfall() : rainfallData;
    const psiToShow =
      activeFilter === "Critical" ? getCriticalPsi() : psiData.readings || {};
    const airTempToShow =
      activeFilter === "Critical" ? getCriticalAirTemp() : airTempData;

    const hasCriticalData =
      rainfallToShow.length > 0 ||
      Object.keys(psiToShow).length > 0 ||
      airTempToShow.length > 0;

    return (
      <>
        {activeFilter === "Critical" && !hasCriticalData && (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No hazardous conditions detected.
          </Text>
        )}

        {activeFilter === "Critical" && hasCriticalData && (
          <>
            {/* Guidance messages only in Critical tab */}
            {rainfallToShow.length > 0 && (
              <Text style={styles.guidanceText}>{guidanceMessages.rainfall}</Text>
            )}
            {Object.keys(psiToShow).length > 0 && (
              <Text style={styles.guidanceText}>{guidanceMessages.psi}</Text>
            )}
            {airTempToShow.length > 0 && (
              <Text style={styles.guidanceText}>{guidanceMessages.airTemp}</Text>
            )}

            {/* Rainfall */}
            {rainfallToShow.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Rainfall (mm)</Text>
                {rainfallToShow.map((station) => (
                  <Card
                    key={station.stationId}
                    title={`Station: ${station.stationId}`}
                    subtitle={`Time: ${new Date(station.timestamp).toLocaleString()}`}
                    value={`${station.value} mm`}
                  />
                ))}
              </>
            )}

            {/* PSI */}
            {Object.keys(psiToShow).length > 0 && (
              <>
                <Text style={styles.sectionTitle}>PSI (24-hourly)</Text>
                {["north", "south", "east", "west", "central", "national"]
                  .filter((region) => psiToShow[region] !== undefined)
                  .map((region) => (
                    <Card
                      key={region}
                      title={`${region.charAt(0).toUpperCase() + region.slice(1)}`}
                      value={psiToShow[region]}
                    />
                  ))}
                <Text style={styles.timestamp}>
                  Last updated: {new Date(psiData.timestamp).toLocaleString()}
                </Text>
              </>
            )}

            {/* Air Temperature */}
            {airTempToShow.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Air Temperature (°C)</Text>
                {airTempToShow.map((station) => (
                  <Card
                    key={station.stationId}
                    title={`Station: ${station.stationId}`}
                    subtitle={`Time: ${new Date(station.timestamp).toLocaleString()}`}
                    value={`${station.value}°C`}
                  />
                ))}
              </>
            )}
          </>
        )}

        {activeFilter === "All" && (
          <>
            {/* All data view */}
            {rainfallToShow.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Rainfall (mm)</Text>
                {rainfallToShow.map((station) => (
                  <Card
                    key={station.stationId}
                    title={`Station: ${station.stationId}`}
                    subtitle={`Time: ${new Date(station.timestamp).toLocaleString()}`}
                    value={`${station.value} mm`}
                  />
                ))}
              </>
            )}

            {Object.keys(psiToShow).length > 0 && (
              <>
                <Text style={styles.sectionTitle}>PSI (24-hourly)</Text>
                {["north", "south", "east", "west", "central", "national"]
                  .filter((region) => psiToShow[region] !== undefined)
                  .map((region) => (
                    <Card
                      key={region}
                      title={`${region.charAt(0).toUpperCase() + region.slice(1)}`}
                      value={psiToShow[region]}
                    />
                  ))}
                <Text style={styles.timestamp}>
                  Last updated: {new Date(psiData.timestamp).toLocaleString()}
                </Text>
              </>
            )}

            {airTempToShow.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Air Temperature (°C)</Text>
                {airTempToShow.map((station) => (
                  <Card
                    key={station.stationId}
                    title={`Station: ${station.stationId}`}
                    subtitle={`Time: ${new Date(station.timestamp).toLocaleString()}`}
                    value={`${station.value}°C`}
                  />
                ))}
              </>
            )}
          </>
        )}
      </>
    );
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#D20F0F" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Toggle Buttons */}
      <View style={styles.buttonRow}>
        {["Critical", "All"].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[styles.button, activeFilter === filter && styles.activeButton]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text
              style={[
                styles.buttonText,
                activeFilter === filter && styles.activeButtonText,
              ]}
            >
              {filter === "Critical" ? "Critical/Hazardous" : "All Data"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {renderData()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingHorizontal: 20, 
    backgroundColor: "#FBFBFE" 
  },

  // Loading for API
  loaderContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: "bold", 
    marginVertical: 10, 
    color: "#D20F0F" 
  },
  card: {
    backgroundColor: "#E0E0E0",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  cardWithSubtitle: {
    paddingBottom: 10,
  },
  cardTitle: { 
    fontSize: 16, 
    fontWeight: "bold", 
    marginBottom: 5 
  },
  cardSubtitle: { 
    fontSize: 14, 
    color: "#555", 
    marginBottom: 3 
  },
  cardValue: { 
    fontSize: 16, 
    color: "black", 
    fontWeight: "bold" 
  },
  timestamp: { 
    fontSize: 12, 
    color: "#555", 
    marginTop: 5, 
    marginBottom: 10 
  },  
  guidanceText: {
    backgroundColor: "#FFF4E5",
    color: "#D97706",
    fontSize: 16,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    textAlign: "center",
    fontWeight: "bold",
  },

  // Buttons
  buttonRow: { 
    flexDirection: "row", 
    justifyContent: "center", 
    marginVertical: 10,
    marginTop: 20,
    marginBottom: 20,
    backgroundColor: "#FBFBFE",
  },
  button: {
    borderRadius: 25,
    backgroundColor: "#E0E0E0",
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 5,
  },
  activeButton: { 
    backgroundColor: "#D20F0F" 
  },
  buttonText: { 
    color: "black", 
    fontSize: 14 
  },
  activeButtonText: { 
    color: "white", 
    fontWeight: "bold" 
  },
});
