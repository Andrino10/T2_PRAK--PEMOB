import React from "react";
import { FlatList, View, Text, StyleSheet, SafeAreaView } from "react-native";
import { meetings } from "../data/meetings";
import MeetingItem from "../components/MeetingItem";

export default function MeetingScreen() {
  // Key extractor
  const keyExtractor = (item) => item.id;

  // Item Separator Component: Spacing + Divider Line
  const renderSeparator = () => (
    <View style={styles.separatorContainer}>
      <View style={styles.separatorLine} />
    </View>
  );

  // List Header Component
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Agenda Pertemuan Kuliah</Text>
      <Text style={styles.headerSubtitle}>
        Daftar lengkap topik pembahasan dan jadwal pengerjaan per sesi kuliah.
      </Text>
    </View>
  );

  // List Empty Component
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📭</Text>
      <Text style={styles.emptyTitle}>Belum Ada Pertemuan</Text>
      <Text style={styles.emptySubtitle}>Data pertemuan kuliah tidak ditemukan atau kosong.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={meetings}
        renderItem={({ item }) => <MeetingItem item={item} />}
        keyExtractor={keyExtractor}
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContainer}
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
  listContainer: {
    padding: 20,
    flexGrow: 1,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  separatorContainer: {
    paddingVertical: 8,
    justifyContent: "center",
  },
  separatorLine: {
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4B5563",
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: "#9CA3AF",
    textAlign: "center",
    maxWidth: "80%",
  },
});
