// Screens/ResourcesScreen.js

import React, { useState } from "react";
import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const guidesData = [
  {
    id: 1,
    title: "CPR (Cardiopulmonary Resuscitation) Guide",
    description: "Learn the steps to perform CPR in case of cardiac arrest or breathing emergencies.",
    steps: [
      "Check the scene for safety and the person for responsiveness.",
      "Call emergency services immediately (911 or local number).",
      "Open the airway and check for breathing. If not breathing, begin chest compressions.",
      "Place the heel of one hand on the center of the chest, the other hand on top, interlacing fingers.",
      "Push hard and fast, about 5–6 cm deep at 100–120 compressions per minute.",
      "After 30 compressions, give 2 rescue breaths if trained.",
      "Continue cycles of 30 compressions and 2 breaths until help arrives or the person recovers.",
      "Use an AED (Automated External Defibrillator) if available.",
    ],
    tips: [
      "If you are not trained or uncomfortable giving breaths, perform hands-only CPR.",
      "Make sure the person is on a firm, flat surface for effective compressions.",
    ],
  },
  {
    id: 2,
    title: "Flash Flood Guide",
    description: "Steps to stay safe during flash floods.",
    steps: [
      "Monitor local weather alerts and flood warnings.",
      "Move to higher ground immediately if flooding occurs.",
      "Avoid walking or driving through floodwaters; even shallow water can sweep you away.",
      "Keep emergency kit, water, and essential items ready.",
      "Unplug electrical appliances to prevent shocks.",
      "Do not touch fallen power lines.",
      "Follow evacuation orders from authorities promptly.",
      "Stay informed via news, radio, or official apps.",
    ],
    tips: [
      "Prepare a 'go-bag' with essentials in case of sudden evacuation.",
      "Do not return to flooded areas until authorities declare them safe.",
    ],
  },
  {
    id: 3,
    title: "High Temperature / Heatwave Guide",
    description: "Tips to prevent heat-related illnesses during high temperatures.",
    steps: [
      "Stay hydrated; drink plenty of water even if you don’t feel thirsty.",
      "Avoid strenuous outdoor activities during peak heat hours (10am–4pm).",
      "Wear lightweight, loose-fitting, light-colored clothing.",
      "Use fans or air conditioning to stay cool.",
      "Take cool showers or baths to lower body temperature.",
      "Check on vulnerable people like children, elderly, and those with medical conditions.",
      "Never leave children or pets in parked cars.",
      "Recognize signs of heat exhaustion: dizziness, nausea, headache, rapid pulse.",
    ],
    tips: [
      "Consume light meals; avoid heavy, hot foods.",
      "Apply sunscreen when going outdoors to prevent sunburn.",
    ],
  },
  {
    id: 4,
    title: "Haze / Air Pollution Guide",
    description: "How to protect yourself during haze or poor air quality.",
    steps: [
      "Stay indoors as much as possible when the air quality is poor.",
      "Keep windows and doors closed.",
      "Use air purifiers with HEPA filters if available.",
      "Wear N95 or P2 masks if you need to go outside.",
      "Avoid outdoor exercises or strenuous activities.",
      "Drink plenty of water to stay hydrated.",
      "Monitor local air quality reports and follow official advisories.",
      "Check on vulnerable populations such as children, elderly, and people with respiratory issues.",
    ],
    tips: [
      "Clean indoor surfaces and wash hands regularly to reduce inhalation of dust.",
      "Consult a doctor if you experience breathing difficulties, chest pain, or prolonged coughing.",
    ],
  },
];

// Data
const sheltersData = [
  { id: 1, name: "Telok Blangah CC", address: "450 Telok Blangah Street 31, 108943", icon: "home" },
  { id: 2, name: "Ulu Pandan CC", address: "170 Ghim Moh Road, 279621", icon: "home" },
  { id: 3, name: "Toa Payoh West CC", address: "200 Lorong 2 Toa Payoh, 319642", icon: "home" },
  { id: 4, name: "Marine Parade CC", address: "278 Marine Parade Road, 449282", icon: "home" },
  { id: 5, name: "Pasir Ris Elias CC", address: "93 Pasir Ris Drive 3, 519498", icon: "home" },
  { id: 6, name: "Tampines West CC", address: "10 Tampines Street 81, 529014", icon: "home" },
  { id: 7, name: "Tampines East CC", address: "10 Tampines Street 23, 529341", icon: "home" },
  { id: 8, name: "Punggol CC", address: "3 Hougang Ave 6, 538808", icon: "home" },
  { id: 9, name: "Teck Ghee CC", address: "861 Ang Mo Kio Ave 10, 569734", icon: "home" },
  { id: 10, name: "Ang Mo Kio CC", address: "795 Ang Mo Kio Ave 1, 569976", icon: "home" },
  { id: 11, name: "Bishan CC", address: "51 Bishan Street 13, 579799", icon: "home" },
  { id: 12, name: "Nanyang CC", address: "60 Jurong West Street 91, 649040", icon: "home" },
  { id: 13, name: "Jurong Green CC", address: "6 Jurong West Ave 1, 649520", icon: "home" },
  { id: 14, name: "Hong Kah North CC", address: "30 Bukit Batok Street 31, 659440", icon: "home" },
  { id: 15, name: "Bukit Batok CC", address: "21 Bukit Batok Central, 659959", icon: "home" },
  { id: 16, name: "Zheng Hua CC", address: "1 Segar Road, 677738", icon: "home" },
  { id: 17, name: "Bukit Panjang CC", address: "8 Pending Rd, 678295", icon: "home" },
  { id: 18, name: "Choa Chu Kang CC", address: "35 Teck Whye Ave, 688892", icon: "home" },
  { id: 19, name: "Nee Soon East CC", address: "1 Yishun Ave 9, 768893", icon: "home" },
  { id: 20, name: "Tengah CC", address: "119 Plantation Cres, 690119", icon: "home" },
  { id: 21, name: "Nee Soon South CC", address: "30 Yishun Street 81, 768455", icon: "home" },
  { id: 22, name: "Tampines Changkat CC", address: "13 Tampines Street 11, 529453", icon: "home" },
  { id: 23, name: "Tampines North CC", address: "2 Tampines Street 41, 529204", icon: "home" },
];

const contactsData = [
  { id: 1, service: "Police Emergencies", number: "999", icon: "call" },
  { id: 2, service: "Police Emergency SMS", number: "70999", icon: "chatbox" },
  { id: 3, service: "Police Hotline", number: "1800 255 0000", icon: "car" },
  { id: 4, service: "SCDF Ambulance and Fire Service", number: "995", icon: "alert-circle" },
  { id: 5, service: "Non-Emergency Ambulance Service", number: "1777", icon: "alert-circle" },
  { id: 6, service: "Traffic Police Information Hotline", number: "6547 0000", icon: "alert-circle" },
  { id: 7, service: "SP PowerGrid (for blackouts)", number: "1800 778 8888", icon: "call" },
  { id: 8, service: "Floods or Drain Obstruction", number: "1800 284 6600", icon: "call" },
  { id: 9, service: "City Gas (Gas disruption or leakage)", number: "1800 752 1800", icon: "call" },
  { id: 10, service: "Animal & Veterinary Service for Pet Emergencies", number: "1800 476 1600", icon: "call" },
];

// Card
const ResourceCard = ({ icon, title, description, leftColor, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} disabled={!onPress}>
    <View style={[styles.iconContainer, { backgroundColor: leftColor }]}>
      <Ionicons name={icon} size={24} color="white" />
    </View>
    <View style={styles.cardContent}>
      <Text style={styles.cardTitle}>{title}</Text>
      {description && <Text style={styles.cardDescription}>{description}</Text>}
    </View>
  </TouchableOpacity>
);

export default function ResourcesScreen() {
  const [activeView, setActiveView] = useState("Guides");
  const [selectedGuide, setSelectedGuide] = useState(null);

  // When clicked on the guide to expand and show more
  const renderContent = () => {
    if (activeView === "Guides") {
      if (selectedGuide) {
        return (
          <View style={styles.detailContainer}>
            <Text style={styles.detailTitle}>{selectedGuide.title}</Text>
            <Text style={styles.detailDescription}>{selectedGuide.description}</Text>
            <Text style={styles.detailDescription2}>{selectedGuide.steps}</Text>
            <Text style={styles.detailDescription3}>{selectedGuide.tips}</Text>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedGuide(null)}
            >
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          </View>
        );
      }
      return guidesData.map((item) => (
        <ResourceCard
          key={item.id}
          icon="book"
          title={item.title}
          description={item.description}
          leftColor="#1E90FF"
          onPress={() => setSelectedGuide(item)}
        />
      ));
    }

    if (activeView === "Shelters") {
      return sheltersData.map((item) => (
        <ResourceCard
          key={item.id}
          icon={item.icon}
          title={item.name}
          description={item.address}
          leftColor="#32CD32"
        />
      ));
    }

    if (activeView === "Contacts") {
      return contactsData.map((item) => (
        <ResourceCard
          key={item.id}
          icon={item.icon}
          title={item.service}
          description={item.number}
          leftColor="#FF8C00"
        />
      ));
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>
        {["Guides", "Shelters", "Contacts"].map((view) => (
          <TouchableOpacity
            key={view}
            style={[styles.button, activeView === view && styles.activeButton]}
            onPress={() => {
              setActiveView(view);
              setSelectedGuide(null);
            }}
          >
            <Text style={[styles.buttonText, activeView === view && styles.activeButtonText]}>
              {view}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView style={styles.scrollcontent} showsVerticalScrollIndicator={false}>
        {renderContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBFBFE",
    paddingTop: 70,
    alignItems: "center",
  },

  // Top buttons
  buttonRow: {
    flexDirection: "row",
    marginBottom: 15,
    marginTop: -45,
  },
  button: {
    borderRadius: 25,
    backgroundColor: "#E0E0E0",
    paddingVertical: 10,
    paddingHorizontal: 25,
    marginHorizontal: 8,
  },
  activeButton: {
    backgroundColor: "#D20F0F",
  },
  buttonText: {
    color: "black",
  },
  activeButtonText: {
    color: "white",
  },
  scrollcontent: {
    width: "90%",
    marginTop: 10,
  },

  // Data cards
  card: {
    flexDirection: "row",
    backgroundColor: "#E0E0E0",
    borderRadius: 10,
    marginBottom: 15,
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  cardContent: {
    flex: 1,
    padding: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: "#555",
  },
  detailContainer: {
    backgroundColor: "#E0E0E0",
    borderRadius: 12,
    padding: 20,
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  detailDescription: {
    fontSize: 16,
    lineHeight: 22,
  },
  detailDescription2: {
    fontSize: 16,
    lineHeight: 22,
    marginTop: 10,
  },
  detailDescription3: {
    fontSize: 16,
    lineHeight: 22,
    marginTop: 10,
  },
  backButton: {
    marginTop: 50,
    paddingVertical: 10,
    paddingHorizontal: 25,
    backgroundColor: "#D20F0F",
    borderRadius: 25,
    alignSelf: "flex-start",
  },
  backButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
