import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
    Alert,
    Pressable,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import { employeeCredentials } from "../../src/data/employeeCredentials";

export default function EmployeeLogin() {
  // Activity: hosts the app screen; in Expo this role is handled by the native shell.
  // Layout: defines the UI structure; this component renders the screen tree.
  // Manifest: declares app metadata like name and permissions; Expo manages it via app.json.
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

  const handleLogin = () => {
    const match = employeeCredentials.find(
      (account) => account.email === email.trim() && account.password === password
    );

    if (!match) {
      Alert.alert("Access denied", "Your employee credentials are incorrect.");
      return;
    }

    router.replace("/dashboard/employee");
  };

  return (
    <SafeAreaView className={`flex-1 ${palette.background}`}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
      >
        <View className="mb-8 flex-row justify-between">
          <Pressable
            onPress={() => router.back()}
            className={`rounded-full px-4 py-2 ${palette.surface} ${palette.border} border`}
          >
            <Text className={`text-sm font-medium ${palette.primaryText}`}>Back</Text>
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
            Employee Console
          </Text>
          <Text className={`mt-2 text-3xl font-semibold ${palette.primaryText}`}>
            Sign in as Employee
          </Text>
          <Text className={`mt-3 text-sm leading-6 ${palette.secondaryText}`}>
            Enter your email and password to access the employee workspace. Use a sample account if you are exploring the UI.
          </Text>

          <View className="mt-8">
            <Text className={`text-sm font-semibold ${palette.primaryText}`}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="sophie.chen@aurora.io"
              placeholderTextColor="#94a3b8"
              autoCapitalize="none"
              keyboardType="email-address"
              className={`mt-2 rounded-2xl border px-4 py-3 text-base ${palette.surface} ${palette.border}`}
            />
          </View>

          <View className="mt-6">
            <Text className={`text-sm font-semibold ${palette.primaryText}`}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              className={`mt-2 rounded-2xl border px-4 py-3 text-base ${palette.surface} ${palette.border}`}
            />
          </View>

          <Pressable
            onPress={handleLogin}
            className={`mt-8 items-center justify-center rounded-full px-4 py-3 ${palette.accent}`}
          >
            <Text className="text-sm font-semibold uppercase tracking-wide text-white">
              Enter Console
            </Text>
          </Pressable>

          <View className={`mt-10 rounded-2xl border px-4 py-4 ${palette.surface} ${palette.border}`}>
            <Text className={`text-sm font-semibold ${palette.primaryText}`}>
              Sample employee accounts
            </Text>
            <Text className={`mt-1 text-xs ${palette.secondaryText}`}>
              Use one of the following email / password pairs while testing the employee console.
            </Text>
            {employeeCredentials.map((account) => (
              <View key={account.email} className="mt-4">
                <Text className={`text-sm font-semibold ${palette.primaryText}`}>
                  {account.name}
                </Text>
                <Text className={`text-xs ${palette.secondaryText}`}>{account.email}</Text>
                <Text className={`text-xs font-semibold ${palette.secondaryText}`}>
                  Password: <Text className="font-medium">{account.password}</Text>
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
