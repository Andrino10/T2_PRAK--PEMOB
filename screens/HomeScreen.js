import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Welcome Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerSubtitle}>Dashboard Akademik</Text>
          <Text style={styles.bannerTitle}>Sistem Informasi Jadwal Kuliah</Text>
          <Text style={styles.bannerDesc}>
            Aplikasi pendukung perkuliahan untuk mengelola mata kuliah, pertemuan kelas, dan jadwal mingguan secara praktis.
          </Text>
        </View>

        {/* Menu Navigation Cards */}
        <View style={styles.menuContainer}>
          <Text style={styles.sectionTitle}>Menu Utama</Text>

          {/* Menu Item 1 */}
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("CourseSummary")}
          >
            <View style={[styles.iconContainer, { backgroundColor: "#EEF2F6" }]}>
              <Text style={styles.iconEmoji}>📚</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Ringkasan Mata Kuliah</Text>
              <Text style={styles.cardDescription}>
                Daftar mata kuliah aktif, jumlah SKS, dan dosen pengampu semester ini.
              </Text>
            </View>
            <Text style={styles.chevron}>→</Text>
          </TouchableOpacity>

          {/* Menu Item 2 */}
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Meeting")}
          >
            <View style={[styles.iconContainer, { backgroundColor: "#EEF2F6" }]}>
              <Text style={styles.iconEmoji}>📅</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Daftar Pertemuan</Text>
              <Text style={styles.cardDescription}>
                Jadwal dan topik pembahasan lengkap dari setiap pertemuan kuliah.
              </Text>
            </View>
            <Text style={styles.chevron}>→</Text>
          </TouchableOpacity>

          {/* Menu Item 3 */}
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Schedule")}
          >
            <View style={[styles.iconContainer, { backgroundColor: "#EEF2F6" }]}>
              <Text style={styles.iconEmoji}>🕒</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Jadwal Kuliah</Text>
              <Text style={styles.cardDescription}>
                Jadwal harian beserta ruangan kelas yang terstruktur berdasarkan hari.
              </Text>
            </View>
            <Text style={styles.chevron}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Footer info */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Praktikum Pemrograman Mobile</Text>
          <Text style={styles.footerVersion}>v1.0.0 • Expo SDK 57</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: "space-between",
  },
  banner: {
    backgroundColor: "#4F46E5",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  bannerSubtitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#E0E7FF",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
    lineHeight: 28,
  },
  bannerDesc: {
    fontSize: 13,
    color: "#E0E7FF",
    lineHeight: 18,
  },
  menuContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  iconEmoji: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 16,
  },
  chevron: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#9CA3AF",
    marginLeft: 8,
  },
  footer: {
    alignItems: "center",
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  footerText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9CA3AF",
  },
  footerVersion: {
    fontSize: 10,
    color: "#9CA3AF",
    marginTop: 2,
  },
});
