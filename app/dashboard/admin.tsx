import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useMemo, useState } from "react";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function AdminDashboard() {
  // Activity: hosts the app screen; in Expo this role is handled by the native shell.
  // Layout: defines the UI structure; this component renders the screen tree.
  // Manifest: declares app metadata like name and permissions; Expo manages it via app.json.
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const [users, setUsers] = useState(() => [
    {
      id: "admin-1",
      name: "Elaine Rivers",
      role: "admin" as const,
      email: "elaine@aurora.io",
      password: "admin123",
      revenue: 42500,
      income: 15800,
      lastLogin: "Today, 09:14",
    },
    {
      id: "admin-2",
      name: "Khalid Patel",
      role: "admin" as const,
      email: "khalid@aurora.io",
      password: "admin456",
      revenue: 39800,
      income: 14650,
      lastLogin: "Yesterday, 18:42",
    },
    {
      id: "emp-1",
      name: "Sophie Chen",
      role: "employee" as const,
      email: "sophie@aurora.io",
      password: "employee1",
      revenue: 17800,
      income: 5100,
      lastLogin: "Today, 08:03",
    },
    {
      id: "emp-2",
      name: "Miguel Torres",
      role: "employee" as const,
      email: "miguel@aurora.io",
      password: "employee2",
      revenue: 12600,
      income: 4200,
      lastLogin: "Today, 10:27",
    },
    {
      id: "emp-3",
      name: "Amelia Novak",
      role: "employee" as const,
      email: "amelia@aurora.io",
      password: "employee3",
      revenue: 9600,
      income: 3100,
      lastLogin: "Yesterday, 15:58",
    },
  ]);

  const [selectedRole, setSelectedRole] = useState<"admin" | "employee">("admin");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee" as "admin" | "employee",
  });

  const palette = useMemo(
    () => ({
      background: theme === "dark" ? "bg-slate-950" : "bg-slate-100",
      surface: theme === "dark" ? "bg-slate-900" : "bg-white",
      surfaceAlt: theme === "dark" ? "bg-slate-800" : "bg-slate-50",
      border: theme === "dark" ? "border-slate-800" : "border-slate-200",
      primaryText: theme === "dark" ? "text-slate-50" : "text-slate-900",
      secondaryText: theme === "dark" ? "text-slate-400" : "text-slate-500",
      accent: theme === "dark" ? "bg-emerald-500" : "bg-indigo-500",
      accentText: "text-white",
    }),
    [theme]
  );
  const isDark = theme === "dark";

  const revenueTotals = useMemo(() => {
    const totalRevenue = users.reduce((sum, user) => sum + user.revenue, 0);
    const totalIncome = users.reduce((sum, user) => sum + user.income, 0);
    const adminCount = users.filter((user) => user.role === "admin").length;
    const employeeCount = users.length - adminCount;

    return { totalRevenue, totalIncome, adminCount, employeeCount };
  }, [users]);

  const metrics = useMemo(
    () => [
      {
        title: "Total Revenue",
        value: `$${revenueTotals.totalRevenue.toLocaleString()}`,
        delta: "Portfolio generated this quarter",
      },
      {
        title: "Total Income",
        value: `$${revenueTotals.totalIncome.toLocaleString()}`,
        delta: "All users combined",
      },
      {
        title: "Admins",
        value: `${revenueTotals.adminCount}`,
        delta: "Leadership accounts",
      },
      {
        title: "Employees",
        value: `${revenueTotals.employeeCount}`,
        delta: "Active earners",
      },
    ],
    [revenueTotals]
  );

  const revenueTrend = [68, 54, 72, 80, 65, 90];

  const recentActivity = useMemo(
    () =>
      users.slice(0, 4).map((user) => ({
        id: user.id,
        title: `${user.name} logged in`,
        time: user.lastLogin,
      })),
    [users]
  );

  const teamPerformance = useMemo(
    () =>
      users
        .filter((user) => user.role === "employee")
        .map((user) => ({
          id: user.id,
          name: user.name,
          progress: Math.min(100, Math.round((user.revenue / 20000) * 100)),
        })),
    [users]
  );

  const filteredUsers = useMemo(
    () =>
      selectedRole === "admin"
        ? users
        : users.filter((user) => user.role === selectedRole),
    [users, selectedRole]
  );

  const handleChangeForm = useCallback(
    (field: "name" | "email" | "password" | "role", value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleCreateUser = useCallback(() => {
    if (!form.name || !form.email || !form.password) {
      return;
    }

    setUsers((prev) => [
      {
        id: `${form.role}-${Date.now()}`,
        name: form.name,
        role: form.role,
        email: form.email,
        password: form.password,
        revenue: 0,
        income: 0,
        lastLogin: "Just now",
      },
      ...prev,
    ]);

    setForm({ name: "", email: "", password: "", role: "employee" });
  }, [form]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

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
            onPress={toggleTheme}
            className={`rounded-full px-4 py-2 ${palette.surface} ${palette.border} border`}
          >
            <Text className={`text-sm font-medium ${palette.primaryText}`}>
              {theme === "dark" ? "Night" : "Day"} mode
            </Text>
          </Pressable>
        </View>

        <View className="mt-2">
          {metrics.map((metric) => (
            <View
              key={metric.title}
              className={`mb-4 rounded-3xl ${palette.surface} ${palette.border} border px-5 py-6`}
              style={[styles.cardShadow, theme === "dark" && styles.cardShadowDark]}
            >
              <Text className={`text-sm font-medium uppercase tracking-wide ${palette.secondaryText}`}>
                {metric.title}
              </Text>
              <Text className={`mt-3 text-3xl font-semibold ${palette.primaryText}`}>
                {metric.value}
              </Text>
              <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
                {metric.delta}
              </Text>
            </View>
          ))}
        </View>

        <View className="mt-10 rounded-3xl">
          <View
            className={`rounded-3xl ${palette.surface} ${palette.border} border px-6 py-6`}
            style={[styles.cardShadow, theme === "dark" && styles.cardShadowDark]}
          >
            <View className="flex-row items-center justify-between">
              <Text className={`text-lg font-semibold ${palette.primaryText}`}>
                Revenue Trend
              </Text>
              <Text className={`text-sm ${palette.secondaryText}`}>Past 6 months</Text>
            </View>
            <View className="mt-6 flex-row items-end justify-between" style={styles.barGroup}>
              {revenueTrend.map((value, index) => (
                <View key={index} className="flex-1 items-center" style={styles.barWrapper}>
                  <View
                    className={`w-full overflow-hidden rounded-2xl ${palette.surfaceAlt} ${palette.border} border`}
                    style={{ height: 120 }}
                  >
                    <View
                      className={`absolute bottom-0 left-0 right-0 rounded-2xl ${palette.accent}`}
                      style={{ height: `${value}%` }}
                    />
                  </View>
                  <Text className={`mt-3 text-xs ${palette.secondaryText}`}>
                    {`M${index + 1}`}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="mt-10">
          <View
            className={`rounded-3xl ${palette.surface} ${palette.border} border px-6 py-6`}
            style={[styles.cardShadow, theme === "dark" && styles.cardShadowDark]}
          >
            <View className="flex-row items-center justify-between">
              <Text className={`text-lg font-semibold ${palette.primaryText}`}>
                User Roles
              </Text>
              <View className={`flex-row rounded-full border px-1 py-1 ${palette.border}`}>
                {(["admin", "employee"] as const).map((role) => (
                  <Pressable
                    key={role}
                    onPress={() => setSelectedRole(role)}
                    className={`rounded-full px-3 py-2 ${
                      selectedRole === role ? palette.accent : ""
                    }`}
                    style={styles.segmentSpacing}
                  >
                    <Text
                      className={`text-xs font-semibold uppercase tracking-wide ${
                        selectedRole === role ? palette.accentText : palette.secondaryText
                      }`}
                    >
                      {role === "admin" ? "Admins" : "Employees"}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View className="mt-5">
              {filteredUsers.map((user) => (
                <View
                  key={user.id}
                  className={`mb-4 rounded-2xl ${palette.surfaceAlt} ${palette.border} border px-4 py-4`}
                >
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className={`text-base font-semibold ${palette.primaryText}`}>
                        {user.name}
                      </Text>
                      <Text className={`mt-1 text-sm ${palette.secondaryText}`}>
                        {user.email}
                      </Text>
                      <Text className={`mt-2 text-xs font-semibold uppercase tracking-wide ${palette.secondaryText}`}>
                        Role: {user.role === "admin" ? "Admin" : "Employee"}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className={`text-sm font-semibold ${palette.primaryText}`}>
                        Revenue: ${user.revenue.toLocaleString()}
                      </Text>
                      <Text className={`mt-1 text-xs ${palette.secondaryText}`}>
                        Income: ${user.income.toLocaleString()}
                      </Text>
                    </View>
                  </View>
                  <Text className={`mt-3 text-xs ${palette.secondaryText}`}>
                    Last login: {user.lastLogin}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mt-10">
            <View
              className={`rounded-3xl ${palette.surface} ${palette.border} border px-6 py-6`}
              style={[styles.cardShadow, theme === "dark" && styles.cardShadowDark]}
            >
              <Text className={`text-lg font-semibold ${palette.primaryText}`}>
                Recent Activity
              </Text>
              <View className="mt-4">
                {recentActivity.map((item, idx) => (
                  <View
                    key={item.id}
                    className={`border-b ${palette.border} py-4`}
                    style={idx === recentActivity.length - 1 ? styles.borderTransparent : undefined}
                  >
                    <Text className={`text-base font-medium ${palette.primaryText}`}>
                      {item.title}
                    </Text>
                    <Text className={`mt-1 text-sm ${palette.secondaryText}`}>
                      {item.time}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View className="mt-10">
            <View
              className={`rounded-3xl ${palette.surface} ${palette.border} border px-6 py-6`}
              style={[styles.cardShadow, theme === "dark" && styles.cardShadowDark]}
            >
              <Text className={`text-lg font-semibold ${palette.primaryText}`}>
                Team Performance
              </Text>
              <View className="mt-4">
                {teamPerformance.map((team) => (
                  <View
                    key={team.id}
                    className="mb-5"
                    style={team.id === teamPerformance[teamPerformance.length - 1]?.id ? styles.noMarginBottom : undefined}
                  >
                    <View className="flex-row items-center justify-between">
                      <Text className={`text-base font-medium ${palette.primaryText}`}>
                        {team.name}
                      </Text>
                      <Text className={`text-sm ${palette.secondaryText}`}>
                        {team.progress}%
                      </Text>
                    </View>
                    <View className={`mt-2 h-2 overflow-hidden rounded-full ${palette.surfaceAlt}`}>
                      <View
                        className={`h-full rounded-full ${palette.accent}`}
                        style={{ width: `${team.progress}%` }}
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View className="mt-10">
            <View
              className={`rounded-3xl ${palette.surface} ${palette.border} border px-6 py-6`}
              style={[styles.cardShadow, theme === "dark" && styles.cardShadowDark]}
            >
              <Text className={`text-lg font-semibold ${palette.primaryText}`}>
                Create New User
              </Text>
              <View className="mt-4">
                <Text className={`text-sm font-medium ${palette.primaryText}`}>Role</Text>
                <View className="mt-2 flex-row">
                  {(["admin", "employee"] as const).map((role) => (
                    <Pressable
                      key={role}
                      onPress={() => handleChangeForm("role", role)}
                      className={`rounded-full px-3 py-2 ${
                        form.role === role ? palette.accent : palette.surfaceAlt
                      } ${palette.border} border`}
                      style={styles.segmentSpacing}
                    >
                      <Text
                        className={`text-xs font-semibold uppercase tracking-wide ${
                          form.role === role ? palette.accentText : palette.secondaryText
                        }`}
                      >
                        {role === "admin" ? "Admin" : "Employee"}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View className="mt-5">
                <Text className={`text-sm ${palette.secondaryText}`}>Full name</Text>
                <TextInput
                  value={form.name}
                  onChangeText={(text) => handleChangeForm("name", text)}
                  placeholder="Jane Doe"
                  placeholderTextColor={isDark ? "#94a3b8" : "#94a3b8"}
                  className={`mt-2 rounded-2xl border px-4 py-3 ${palette.surfaceAlt} ${palette.border}`}
                />
              </View>

              <View className="mt-5">
                <Text className={`text-sm ${palette.secondaryText}`}>Email</Text>
                <TextInput
                  value={form.email}
                  onChangeText={(text) => handleChangeForm("email", text)}
                  placeholder="user@aurora.io"
                  placeholderTextColor={isDark ? "#94a3b8" : "#94a3b8"}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  className={`mt-2 rounded-2xl border px-4 py-3 ${palette.surfaceAlt} ${palette.border}`}
                />
              </View>

              <View className="mt-5">
                <Text className={`text-sm ${palette.secondaryText}`}>Password</Text>
                <TextInput
                  value={form.password}
                  onChangeText={(text) => handleChangeForm("password", text)}
                  placeholder="••••••••"
                  placeholderTextColor={isDark ? "#94a3b8" : "#94a3b8"}
                  secureTextEntry
                  className={`mt-2 rounded-2xl border px-4 py-3 ${palette.surfaceAlt} ${palette.border}`}
                />
              </View>

              <Pressable
                onPress={handleCreateUser}
                className={`mt-6 items-center justify-center rounded-full px-4 py-3 ${palette.accent}`}
              >
                <Text className="text-sm font-semibold uppercase tracking-wide text-white">
                  Add User
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 14,
  },
  cardShadowDark: {
    shadowOpacity: 0.25,
  },
  borderTransparent: {
    borderBottomWidth: 0,
  },
  barGroup: {
    marginHorizontal: -6,
  },
  barWrapper: {
    marginHorizontal: 6,
  },
  noMarginBottom: {
    marginBottom: 0,
  },
  segmentSpacing: {
    marginHorizontal: 4,
  },
});
