import TabScreenBackground from "@/src/components/customs/TabScreenBackground";
import ClearCompletedButton from "@/src/components/insights/ClearCompletedButton";
import InsightsCategorySection from "@/src/components/insights/InsightsCategorySection";
import InsightsPrioritySection from "@/src/components/insights/InsightsPrioritySection";
import InsightsStatsSection from "@/src/components/insights/InsightsStatsSection";
import UserProfile from "@/src/components/insights/UserProfile";
import { ScrollView } from "react-native";

const InsightsScreen = () => {
  return (
    <>
      <ScrollView
        className="flex-1 bg-background py-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 14 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <TabScreenBackground />

        <UserProfile />
        <InsightsStatsSection />
        <InsightsCategorySection />
        <InsightsPrioritySection />
        <ClearCompletedButton />
      </ScrollView>

    </>
  );
};

export default InsightsScreen;