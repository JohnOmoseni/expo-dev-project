import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";

const PlannerHeroImage = () => {
  return (
    <View className="overflow-hidden rounded-[30px] h-56 border border-border bg-card">
      <Image
        source={require("../../../assets/images/hero.png")}
        style={{ height: 224, width: "100%" }}
        contentFit="cover"
      />
      <LinearGradient
        pointerEvents="none"
        colors={["rgba(0,0,0,0.4)", "transparent"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 72 }}
      />
      <LinearGradient
        pointerEvents="none"
        colors={["transparent", "rgba(0,0,0,0.4)"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 72 }}
      />
    </View>
  );
};
export default PlannerHeroImage;