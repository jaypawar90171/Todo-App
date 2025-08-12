import { createSettingsStyles } from "@/assets/styles/settings.styles";
import DangerZone from "@/components/DangerZone ";
import Preferences from "@/components/Preferences ";
import ProgressStats from "@/components/ProgressStats";
import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  const [isAutoSync, setisAutoSync] = useState(true);
  const [isNotificationEnabled, setisNotificationEnabled] = useState(true);
  const { colors, toggleDarkMode, isDarkMode } = useTheme();
  const settingStyles = createSettingsStyles(colors);

  return (
    <LinearGradient
      style={settingStyles.container}
      colors={colors.gradients.background}
    >
      <SafeAreaView style={settingStyles.safeArea}>
        {/* HEADER */}
        <View style={settingStyles.header}>
          <View style={settingStyles.titleContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={settingStyles.iconContainer}
            >
              <Ionicons name="settings" size={28} color="#ffffff" />
            </LinearGradient>
            <View>
              <Text style={settingStyles.title}>Settings</Text>
              <Text style={settingStyles.subtitle}>
                You can manage your settings here
              </Text>
            </View>
          </View>
        </View>

        <ScrollView
          style={settingStyles.scrollView}
          contentContainerStyle={settingStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgressStats />
          <Preferences />
          <DangerZone />
          
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}
