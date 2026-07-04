import React from "react";
import { ScrollView, StyleSheet, View, Text, SafeAreaView } from "react-native";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

export default function CourseSummaryScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Ringkasan Semester</Text>
          <Text style={styles.subtitle}>
            Total terdapat {courses.length} mata kuliah aktif semester ini.
          </Text>
        </View>

        <View style={styles.listContainer}>
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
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
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  listContainer: {
    flex: 1,
  },
});
