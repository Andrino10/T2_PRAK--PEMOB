import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerContainer}>
        <Text style={styles.courseName}>{course.name}</Text>
        <View style={styles.codeBadge}>
          <Text style={styles.codeText}>{course.code}</Text>
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Bobot SKS</Text>
          <Text style={styles.detailValue}>{course.credits} SKS</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Dosen Pengampu</Text>
          <Text style={styles.lecturerValue}>{course.lecturer}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    // Elevation shadow for Android
    elevation: 3,
    // Shadow for iOS
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  courseName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    flex: 1,
    lineHeight: 24,
  },
  codeBadge: {
    backgroundColor: "#EEF2F6",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D2D6DC",
    alignSelf: "flex-start",
  },
  codeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4F46E5",
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 12,
  },
  detailsContainer: {
    gap: 10,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  lecturerValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4F46E5",
    maxWidth: "65%",
    textAlign: "right",
  },
});
