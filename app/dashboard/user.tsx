import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

export default function UserDashboard() {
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

  const usage = [
    { id: "usage-1", label: "Compute", value: "86 hrs", description: "EC2 instances" },
    { id: "usage-2", label: "Storage", value: "1.2 TB", description: "Aurora clusters" },
    { id: "usage-3", label: "Support", value: "$320", description: "24/7 priority" },
  ];

  const alerts = [
    { id: "alert-1", title: "Budget threshold", body: "You are at 75% of your monthly budget." },
    { id: "alert-2", title: "Security scan", body: "All workloads passed the nightly security audit." },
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
            User Overview
          </Text>
          <Text className={`mt-2 text-3xl font-semibold ${palette.primaryText}`}>
            Welcome back, Maya
          </Text>
          <Text className={`mt-3 text-sm leading-6 ${palette.secondaryText}`}>
            Review your recent activity, resource usage, and important notifications.
          </Text>
        </View>

        <View className="mt-8">
          <Text className={`text-lg font-semibold ${palette.primaryText}`}>Usage Summary</Text>
          <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
            A high-level look at how your resources are performing.
          </Text>

          <View className="mt-4">
            {usage.map((item) => (
              <View
                key={item.id}
                className={`mb-4 rounded-2xl border px-5 py-4 ${palette.surface} ${palette.border}`}
              >
                <Text className={`text-sm font-semibold uppercase tracking-wide ${palette.secondaryText}`}>
                  {item.label}
                </Text>
                <Text className={`mt-2 text-3xl font-semibold ${palette.primaryText}`}>
                  {item.value}
                </Text>
                <Text className={`mt-2 text-sm ${palette.secondaryText}`}>{item.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-8">
          <Text className={`text-lg font-semibold ${palette.primaryText}`}>Alerts</Text>
          <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
            Stay ahead with real-time notifications from your cloud estate.
          </Text>

          <View className="mt-4">
            {alerts.map((alert) => (
              <View
                key={alert.id}
                className={`mb-4 rounded-2xl border px-5 py-4 ${palette.surface} ${palette.border}`}
              >
                <Text className={`text-base font-semibold ${palette.primaryText}`}>
                  {alert.title}
                </Text>
                <Text className={`mt-2 text-sm ${palette.secondaryText}`}>{alert.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
