import React from "react";
import { SectionList, View, Text, StyleSheet, SafeAreaView } from "react-native";
import { schedules } from "../data/schedules";
import ScheduleItem from "../components/ScheduleItem";

export default function ScheduleScreen() {
  // Render Section Header (Days)
  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeaderContainer}>
      <Text style={styles.sectionHeaderTitle}>{title}</Text>
    </View>
  );

  // List Header Component
  const renderListHeader = () => (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Jadwal Kuliah Mingguan</Text>
      <Text style={styles.listHeaderSubtitle}>
        Susunan waktu kuliah dan penempatan ruangan kelas untuk semester aktif.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <SectionList
        sections={schedules}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ScheduleItem item={item} />}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={renderListHeader}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  container: {
    paddingBottom: 24,
  },
  listHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 8,
  },
  listHeaderTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 4,
  },
  listHeaderSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  sectionHeaderContainer: {
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 10,
    borderRadius: 8,
    // Add elevation/shadow to make headers stand out
    elevation: 3,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
