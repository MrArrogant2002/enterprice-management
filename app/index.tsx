import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

export default function Index() {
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
      secondaryText: theme === "dark" ? "text-slate-400" : "text-slate-600",
      accent: theme === "dark" ? "bg-emerald-500" : "bg-indigo-500",
      accentText: "text-white",
    }),
    [theme]
  );

  type PortalHref = "/login/user" | "/login/employee" | "/login/admin";

  const cards = [
    {
      title: "User Console",
      subtitle: "Monitor personal usage metrics and preferences.",
      href: "/login/user" as PortalHref,
      accent: "bg-indigo-500/15",
    },
    {
      title: "Employee Console",
      subtitle: "Track goals, productivity, and assigned clients.",
      href: "/login/employee" as PortalHref,
      accent: "bg-emerald-500/15",
    },
    {
      title: "Admin Console",
      subtitle: "Control organization-wide revenue and user access.",
      href: "/login/admin" as PortalHref,
      accent: "bg-amber-500/15",
    },
  ] satisfies Array<{
    title: string;
    subtitle: string;
    href: PortalHref;
    accent: string;
  }>;

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <SafeAreaView className={`flex-1 ${palette.background}`}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
      >
        <View className="mb-10 flex-row justify-end">
          <Pressable
            onPress={toggleTheme}
            className={`rounded-full px-4 py-2 ${palette.surface} ${palette.border} border`}
          >
            <Text className={`text-sm font-medium ${palette.primaryText}`}>
              {theme === "dark" ? "Night" : "Day"} mode
            </Text>
          </Pressable>
        </View>

  <View className={`overflow-hidden rounded-3xl border ${palette.border}`}>
          <View
            className={`px-6 py-12 ${
              theme === "dark" ? "bg-slate-900" : "bg-white"
            }`}
          >
            <Text className={`text-4xl font-semibold tracking-tight ${palette.primaryText}`}>
              Aurora Cloud Console
            </Text>
            <Text className={`mt-3 max-w-xl text-base leading-7 ${palette.secondaryText}`}>
              Choose the workspace that matches your access level. Each console delivers role-based insights with the familiar efficiency of AWS design principles.
            </Text>
          </View>
        </View>

        <View className="mt-12">
          <Text className={`text-lg font-semibold ${palette.primaryText}`}>Access Portals</Text>
          <Text className={`mt-2 text-sm ${palette.secondaryText}`}>
            Sign in to tailored dashboards built for clarity, speed, and secure productivity.
          </Text>

          <View className="mt-6">
            {cards.map((card) => (
              <Link key={card.title} href={card.href} asChild>
                <Pressable
                  className={`mb-5 rounded-3xl border px-6 py-7 ${palette.surface} ${palette.border}`}
                >
                  <View className={`h-2 w-16 rounded-full ${card.accent}`} />
                  <Text className={`mt-4 text-2xl font-semibold tracking-tight ${palette.primaryText}`}>
                    {card.title}
                  </Text>
                  <Text className={`mt-2 text-sm leading-6 ${palette.secondaryText}`}>
                    {card.subtitle}
                  </Text>
                  <Text className={`mt-6 text-xs font-semibold uppercase tracking-wide ${palette.accent}`}>
                    Authenticate →
                  </Text>
                </Pressable>
              </Link>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
