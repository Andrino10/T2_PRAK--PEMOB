import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ScheduleItem({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.accentBar} />
      <View style={styles.contentContainer}>
        <Text style={styles.courseName}>{item.courseName}</Text>
        
        <View style={styles.footerContainer}>
          <View style={styles.infoGroup}>
            <Text style={styles.infoLabel}>Ruangan</Text>
            <Text style={styles.roomText}>{item.room}</Text>
          </View>
          <View style={styles.infoGroupRight}>
            <Text style={styles.infoLabelRight}>Waktu</Text>
            <Text style={styles.timeText}>{item.startTime} - {item.endTime}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 12,
    marginHorizontal: 16,
    flexDirection: "row",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    // Elevation shadow for Android
    elevation: 2,
    // Shadow for iOS
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  accentBar: {
    width: 5,
    backgroundColor: "#4F46E5",
  },
  contentContainer: {
    flex: 1,
    padding: 14,
  },
  courseName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 10,
    lineHeight: 20,
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 8,
  },
  infoGroup: {
    flex: 1,
  },
  infoGroupRight: {
    alignItems: "flex-end",
  },
  infoLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "500",
    textTransform: "uppercase",
    marginBottom: 2,
  },
  infoLabelRight: {
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "500",
    textTransform: "uppercase",
    marginBottom: 2,
    textAlign: "right",
  },
  roomText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4B5563",
  },
  timeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4F46E5",
  },
});
