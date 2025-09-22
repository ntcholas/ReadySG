// Screens/PrepareScreen.js

import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from "react-native";
import CheckBox from "expo-checkbox";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function PrepareScreen() {
  // Component States
  const [activeView, setActiveView] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [checklistState, setChecklistState] = useState({});
  const [quizState, setQuizState] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});


  // Data
  const checklists = [
    {
      id: "c1",
      title: "Basic Emergency Kit",
      description: "Essential items for a basic emergency kit.",
      image: require("../assets/emergencykit.jpeg"),
      items: [
        "Water (at least 3 liters per person per day)",
        "Non-perishable food (canned food, energy bars)",
        "Flashlight with extra batteries",
        "First Aid Kit (bandages, antiseptic wipes, painkillers)",
        "Portable phone charger / power bank",
        "Face masks (for haze or dust)",
        "Emergency whistle",
        "Local maps and contact numbers",
        "Personal hygiene items (soap, hand sanitizer, tissues)",
      ],
    },
    {
      id: "c2",
      title: "Extra Emergency Kit",
      description: "Additional items for longer emergencies.",
      image: require("../assets/emergencykit2.jpeg"),
      items: [
        "Extra water and food supplies",
        "Batteries for devices",
        "Radio (battery-powered or hand-crank)",
        "Blankets or sleeping bags",
        "Extra clothing suitable for weather conditions",
        "Multi-purpose tool (knife, scissors, etc.)",
        "Medications (personal prescriptions, pain relievers)",
        "Cash (small denominations)",
        "Emergency shelter items (tarp, rope, duct tape)",
        "Important documents in waterproof bag",
      ],
    },
  ];

  const quizzes = [
    {
      id: "q1",
      title: "Quiz 1",
      questions: [
        {
          question: "What should you do during a flood?",
          options: ["Grab your umbrella", "Move to higher ground", "Sunscreen"],
          answer: "Move to higher ground",
          explanation:
            "During floods, safety comes first. Move to higher ground immediately to avoid rising water.",
        },
        {
          question: "Which items should you include in a flood emergency kit?",
          options: [
            "Water, food, flashlight, first aid kit",
            "Toys and books",
            "Swimming gear",
          ],          
          answer: "Water, food, flashlight, first aid kit",
          explanation: "Emergency supplies should be practical and help sustain you during the flood.",
        },
      ],
    },
    {
      id: "q2",
      title: "Haze Safety Quiz",
      questions: [
        {
          question: "What is the first thing to do during heavy haze?",
          options: ["Wear mask", "Go swimming", "Turn on AC"],
          answer: "Wear mask",
          explanation:
            "Masks help prevent inhalation of harmful particulate matter during haze.",
        },
        {
          question: "Which people are most vulnerable during haze?",
          options: [
            "Children, elderly, and people with respiratory issues",
            "Adults who exercise",
            "People staying indoors",
          ],
          answer: "Children, elderly, and people with respiratory issues",
          explanation:
            "These groups are more susceptible to respiratory problems caused by poor air quality.",
        },
        {
          question: "What should you do to reduce haze exposure indoors?",
          options: [
            "Keep windows and doors closed, use air purifiers",
            "Open windows for fresh air",
            "Go for a run outside",
          ],
          answer: "Keep windows and doors closed, use air purifiers",
          explanation:
            "Minimizing exposure to outdoor air and using air filtration can protect you during haze.",
        },
      ],
    },
    {
    id: "q3",
        title: "Air-Quality Awareness Quiz",
        questions: [
          {
            question: "How can you reduce exposure to polluted air outdoors?",
            options: [
              "Wear mask, limit outdoor activities",
              "Exercise vigorously",
              "Go swimming",
            ],
            answer: "Wear mask, limit outdoor activities",
            explanation:
              "Masks and limiting exposure help reduce health risks from pollution.",
          },
          {
            question: "What indoor tools can help during air pollution?",
            options: [
              "Air purifiers and closed windows",
              "Fans blowing in from outside",
              "Open windows for fresh air",
            ],
            answer: "Air purifiers and closed windows",
            explanation:
              "Air purifiers filter harmful particles indoors; keep windows closed during haze.",
          },
        ],
    },
  ];

  // Load and save user progress for quiz and checklist
  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const checklistData = await AsyncStorage.getItem("checklistState");
    const quizData = await AsyncStorage.getItem("quizState");
    const submittedData = await AsyncStorage.getItem("quizSubmitted");

    if (checklistData) setChecklistState(JSON.parse(checklistData));
    if (quizData) setQuizState(JSON.parse(quizData));
    if (submittedData) setQuizSubmitted(JSON.parse(submittedData));
  };

  const saveProgress = async () => {
    await AsyncStorage.setItem("checklistState", JSON.stringify(checklistState));
    await AsyncStorage.setItem("quizState", JSON.stringify(quizState));
    await AsyncStorage.setItem("quizSubmitted", JSON.stringify(quizSubmitted));
  };

  const toggleChecklistItem = (checklistId, index) => {
    const updated = { ...checklistState };
    if (!updated[checklistId]) updated[checklistId] = [];
    updated[checklistId][index] = !updated[checklistId][index];
    setChecklistState(updated);
    saveProgress();
  };

  const submitQuiz = (quizId) => {
    setQuizSubmitted({ ...quizSubmitted, [quizId]: true });
    saveProgress();

    const quiz = quizzes.find((q) => q.id === quizId);
    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (quizState[quizId]?.[idx] === q.answer) correctCount++;
    });
    Alert.alert(
      "Quiz Result",
      `You got ${correctCount}/${quiz.questions.length} correct!`,
      [{ text: "Done" }]
    );
  };

  // If user clicks on checklist or quiz card, it directs to that page
  const renderDetail = () => {
    if (!selectedItem) return null;

    if (selectedItem.type === "checklist") {
      const checklist = checklists.find((c) => c.id === selectedItem.id);
      return (
        <View style={styles.detailContainer}>
          <TouchableOpacity onPress={() => setSelectedItem(null)}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>

          <Image
            source={
              typeof checklist.image === "string" ? { uri: checklist.image } : checklist.image
            }
            style={styles.checklistImage}
            resizeMode="contain"
          />

          <Text style={styles.detailTitle}>{checklist.title}</Text>
          <Text style={styles.checklistDescription}>
            {checklist.description}
          </Text>

          {checklist.items.map((item, idx) => (
            <View key={idx} style={styles.detailRow}>
              <CheckBox
                value={checklistState[checklist.id]?.[idx] || false}
                onValueChange={() => toggleChecklistItem(checklist.id, idx)}
              />
              <Text style={styles.detailText}>{item}</Text>
            </View>
          ))}
        </View>
      );
    } else if (selectedItem.type === "quiz") {
      const quiz = quizzes.find((q) => q.id === selectedItem.id);
      return (
        <ScrollView style={styles.detailContainer}>
          <TouchableOpacity onPress={() => setSelectedItem(null)}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.detailTitle}>{quiz.title}</Text>

          {quiz.questions.map((q, idx) => (
            <View key={idx} style={styles.detailCard}>
              <Text style={styles.detailText}>{q.question}</Text>
              {q.options.map((opt) => {
                const selected = quizState[quiz.id]?.[idx] === opt;
                const correct = opt === q.answer;

                let backgroundColor = "white";
                if (quizSubmitted[quiz.id]) {
                  if (correct) backgroundColor = "#3CFF5C";
                  if (selected && !correct) backgroundColor = "#E33E50";
                } else if (selected) {
                  backgroundColor = "#B1B1B1";
                }

                return (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.optionButton, { backgroundColor }]}
                    onPress={() => {
                      if (quizSubmitted[quiz.id]) return; // disable after submit
                      const updated = { ...quizState };
                      if (!updated[quiz.id]) updated[quiz.id] = [];
                      updated[quiz.id][idx] = opt;
                      setQuizState(updated);
                      saveProgress();
                    }}
                  >
                    <Text>{opt}</Text>
                  </TouchableOpacity>
                );
              })}
              {quizSubmitted[quiz.id] &&
                quizState[quiz.id]?.[idx] !== q.answer && (
                  <Text style={styles.explanationText}>{q.explanation}</Text>
                )}
            </View>
          ))}

          {!quizSubmitted[quiz.id] && (
            <TouchableOpacity
              style={styles.submitButton}
              onPress={() => submitQuiz(quiz.id)}
            >
              <Text style={styles.submitButtonText}>Submit Quiz</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      );
    }
  };

  const filteredItems = () => {
    if (activeView === "All")
      return [
        ...checklists.map((c) => ({ ...c, type: "checklist" })),
        ...quizzes.map((q) => ({ ...q, type: "quiz" })),
      ];
    if (activeView === "Checklist")
      return checklists.map((c) => ({ ...c, type: "checklist" }));
    if (activeView === "Quiz")
      return quizzes.map((q) => ({ ...q, type: "quiz" }));
  };

  // Preparedness counters
  const completedChecklists = checklists.filter(
    (c) =>
      checklistState[c.id]?.filter(Boolean).length === c.items.length
  ).length;

  const completedQuizzes = quizzes.filter(
    (q) => quizSubmitted[q.id]
  ).length;

  const completionRate = Math.round(
    ((completedChecklists + completedQuizzes) /
      (checklists.length + quizzes.length)) *
      100
  );

  if (selectedItem) return renderDetail();

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>
        {["All", "Checklist", "Quiz"].map((view) => (
          <TouchableOpacity
            key={view}
            style={[styles.button, activeView === view && styles.activeButton]}
            onPress={() => setActiveView(view)}
          >
            <Text
              style={[
                styles.buttonText,
                activeView === view && styles.activeButtonText,
              ]}
            >
              {view}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scrollContent}>
        {filteredItems().map((item) => {
          const color = item.type === "checklist" ? "#4CAF50" : "#FF9800";
          const iconName =
            item.type === "checklist" ? "clipboard-list" : "gamepad-variant";

          const progress =
            item.type === "checklist"
              ? (checklistState[item.id]?.filter(Boolean).length || 0) /
                item.items.length
              : quizSubmitted[item.id]
              ? 1
              : 0;

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() =>
                setSelectedItem({ id: item.id, type: item.type })
              }
            >
              <View style={[styles.iconContainer, { backgroundColor: color }]}>
                <MaterialCommunityIcons
                  name={iconName}
                  size={40}
                  color="white"
                />
              </View>
              <View style={{ marginLeft: 20, flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardType}>
                  {item.type === "checklist" ? "Checklist" : "Quiz"}
                </Text>
                <View style={styles.progressBarBackground}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${progress * 100}%`,
                        backgroundColor: progress === 1 ? "green" : "#D20F0F",
                      },
                    ]}
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.completionContainer}>
        <Text style={styles.preparednessTitle}>Preparedness Level</Text>
        <Text style={styles.completionText}>
          Completed: {completedChecklists}/{checklists.length} Checklists,{" "}
          {completedQuizzes}/{quizzes.length} Quizzes
        </Text>
        <Text style={styles.completionTextPercent}>{completionRate}%</Text>
        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${completionRate}%`,
                backgroundColor:
                  completionRate === 100 ? "green" : "#D20F0F",
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: "#FBFBFE" 
  },

  // Top buttons
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },
  button: {
    borderRadius: 25,
    backgroundColor: "#E0E0E0",
    paddingVertical: 10,
    paddingHorizontal: 25,
    marginHorizontal: 8,
  },
  activeButton: { 
    backgroundColor: "#D20F0F" 
  },
  buttonText: { 
    color: "black" 
  },
  activeButtonText: { 
    color: "white" 
  },

  // Scroll Content
  scrollContent: { 
    flex: 1 
  },
  card: {
    backgroundColor: "#E0E0E0",
    flexDirection: "row",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
    overflow: "hidden",
  },
  iconContainer: {
    marginLeft: -20,
    marginTop: -20,
    marginBottom: -20,
    width: 70,
    height: 110,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: "bold",
    paddingBottom: 10,
  },
  cardType: { 
    fontSize: 12, 
    color: "#555", 
    marginBottom: 5 
  },

  // Progress bar
  progressBarBackground: {
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 4,
    marginTop: 5,
  },
  progressBarFill: { 
    height: 8, 
    borderRadius: 4,
  },
  completionContainer: {
    paddingTop: 20,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: "#DBDBDB",
  },
  preparednessTitle: { 
    fontSize: 24, 
    fontWeight: "bold",
    paddingBottom: 7,
  },
  completionText: {
    fontSize: 14, 
    color: "#555555",
    paddingBottom: 7,
  },
  completionTextPercent: {
    fontSize: 14, 
    color: "#555555",
    paddingBottom: 7,
    textAlign: "right",
    marginTop: -25,
  },

  // Pages for quiz and checklist
  detailContainer: { 
    flex: 1, 
    padding: 20
  },
  backButton: { 
    fontSize: 16, 
    color: "#D20F0F", 
    marginBottom: 10 
  },
  detailTitle: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 15,
    marginTop: 20,
  },
  detailRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 10,
  },
  detailText: { 
    fontSize: 14,
    marginLeft: 20,
  },
  detailCard: {
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginBottom: 10,
  },
  optionButton: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  submitButton: {
    backgroundColor: "#D20F0F",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
    marginBottom: 30,
  },
  submitButtonText: { 
    color: "white", 
    fontWeight: "bold" 
  },
  explanationText: { 
    color: "#D20F0F", 
    marginTop: 5 
  },
  checklistImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  checklistDescription: { 
    fontSize: 14, 
    color: "#555", 
    marginBottom: 15 
  },
});
