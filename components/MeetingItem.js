import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MeetingItem({ item }) {
  // Format date to local Indonesian format if possible, or keep simple
  const formatDate = (dateStr) => {
    const months = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    try {
      const parts = dateStr.split("-");
      if (parts.length === 3) {
        const year = parts[0];
        const monthIndex = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        return `${day} ${months[monthIndex]} ${year}`;
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.courseName}>{item.courseName}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Pertemuan {item.meetingNumber}</Text>
        </View>
      </View>
      
      <Text style={styles.topicText}>{item.topic}</Text>
      
      <View style={styles.footerRow}>
        <Text style={styles.dateLabel}>Tanggal:</Text>
        <Text style={styles.dateText}>{formatDate(item.date)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    // Elevation shadow for Android
    elevation: 2,
    // Shadow for iOS
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  courseName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    flex: 1,
  },
  badge: {
    backgroundColor: "#EEF2F6",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D2D6DC",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4F46E5",
  },
  topicText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
    lineHeight: 22,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
  },
  dateLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  dateText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4B5563",
  },
});
