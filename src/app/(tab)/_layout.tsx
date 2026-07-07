import { useGroceryStore } from "@/src/store/grocery-store";
import { useAuth } from "@clerk/expo";
import {
	Icon,
	Label,
	NativeTabs as Tabs,
	NativeTabTrigger as Trigger,
} from "expo-router/unstable-native-tabs";
import { useColorScheme } from "nativewind";
import React, { useEffect } from "react";

const TabsLayout = () => {
	const { isSignedIn, isLoaded } = useAuth();
	const { loadItems } = useGroceryStore();

	const { colorScheme } = useColorScheme();
	const isDark = colorScheme === "dark";
	const tabTintColor = isDark ? "hsl(142 70% 54%)" : "hsl(147 75% 33%)";

	useEffect(() => {
		loadItems();
	}, []);

	// if (!isSignedIn) {
	// 	return <Redirect href={"/(auth)/sign-in"} />;
	// }

	if (!isLoaded) {
		return null;
	}

	return (
		<Tabs tintColor={tabTintColor}>
			<Trigger name="index">
				<Label>List</Label>
				<Icon
					sf={{
						default: "list.bullet.clipboard",
						selected: "list.bullet.clipboard.fill",
					}}
				/>
			</Trigger>

			<Trigger name="planner">
				<Label>Planner</Label>
				<Icon sf={{ default: "plus.circle", selected: "plus.circle.fill" }} />
			</Trigger>

			<Trigger name="insights">
				<Label>Insights</Label>
				<Icon sf={{ default: "chart.bar", selected: "chart.bar.fill" }} />
			</Trigger>
		</Tabs>
	);
};

export default TabsLayout;
