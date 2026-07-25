import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

export default function EmployeeDashboard() {
  // Activity: hosts the app screen; in Expo this role is handled by the native shell.
  // Layout: defines the UI structure; this component renders the screen tree.
  // Manifest: declares app metadata like name and permissions; Expo manages it via app.json.
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const palette = useMemo(
    () => ({
      background: theme === "dark" ? "bg-slate-950" : "bg-slate-100",
      surface: theme === "dark" ? "bg-slate-900" : "bg-white",
      border: theme === "dark" ? "border-slate-800" : "border-slate-200",
      primaryText: theme === "dark" ? "text-slate-50" : "text-slate-900",
      secondaryText: theme === "dark" ? "text-slate-400" : "text-slate-500",
      accent: theme === "dark" ? "bg-emerald-500" : "bg-indigo-500",
    }),
    [theme]
  );

  const assignments = [
    {
      id: "task-1",
      title: "Renew Apex Labs contract",
      due: "Due in 2 days",
      status: "In progress",
    },
    {
      id: "task-2",
      title: "Prepare Q4 roadmap draft",
      due: "Due Friday",
      status: "Not started",
    },
    {
      id: "task-3",
      title: "Customer health checks",
      due: "Ongoing",
      status: "Ongoing",
    },
  ];

  return (
    <SafeAreaView className={`flex-1 ${palette.background}`}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
      >
        <View className="mb-6 flex-row justify-between">
          <Pressable
            onPress={() => router.replace("/")}
            className={`rounded-full px-4 py-2 ${palette.surface} ${palette.border} border`}
          >
            <Text className={`text-sm font-medium ${palette.primaryText}`}>Sign out</Text>
          </Pressable>
          <Pressable
            onPress={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            className={`rounded-full px-4 py-2 ${palette.surface} ${palette.border} border`}
          >
            <Text className={`text-sm font-medium ${palette.primaryText}`}>
              {theme === "dark" ? "Night" : "Day"} mode
            </Text>
          </Pressable>
        </View>

        <View className={`rounded-3xl border px-6 py-8 ${palette.surface} ${palette.border}`}>
          <Text className={`text-xs font-semibold uppercase tracking-wide ${palette.secondaryText}`}>
            Employee Overview
          </Text>
          <Text className={`mt-2 text-3xl font-semibold ${palette.primaryText}`}>
            Welcome back, Sophie
          </Text>
          <Text className={`mt-3 text-sm leading-6 ${palette.secondaryText}`}>
            Here are the metrics that matter most to your pipeline today.
          </Text>
        </View>

        <View className="mt-8">
          <View
            className={`mb-4 rounded-3xl border px-6 py-6 ${palette.surface} ${palette.border}`}
          >
            <Text className={`text-sm font-semibold uppercase tracking-wide ${palette.secondaryText}`}>
              Weekly Highlights
            </Text>
            <Text className={`mt-4 text-4xl font-semibold ${palette.primaryText}`}>$48,900</Text>
            <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
              Pipeline value attributed to you
            </Text>
          </View>

          <View
            className={`mb-4 rounded-3xl border px-6 py-6 ${palette.surface} ${palette.border}`}
          >
            <Text className={`text-sm font-semibold uppercase tracking-wide ${palette.secondaryText}`}>
              Meetings Scheduled
            </Text>
            <Text className={`mt-4 text-4xl font-semibold ${palette.primaryText}`}>7</Text>
            <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
              Over the next five business days
            </Text>
          </View>
        </View>

        <View className="mt-8">
          <Text className={`text-lg font-semibold ${palette.primaryText}`}>Action Items</Text>
          <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
            Keep momentum by closing out these assignments.
          </Text>

          <View className="mt-4">
            {assignments.map((assignment) => (
              <View
                key={assignment.id}
                className={`mb-4 rounded-2xl border px-5 py-4 ${palette.surface} ${palette.border}`}
              >
                <Text className={`text-base font-semibold ${palette.primaryText}`}>
                  {assignment.title}
                </Text>
                <Text className={`mt-1 text-sm ${palette.secondaryText}`}>
                  {assignment.due}
                </Text>
                <Text className={`mt-2 text-xs font-semibold uppercase tracking-wide ${palette.accent}`}>
                  {assignment.status}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
