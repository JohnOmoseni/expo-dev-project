import * as Slot from "@rn-primitives/slot";
import clsx from "clsx";
import * as React from "react";
import { Text as RNText, type TextProps } from "react-native";

type ThemedTextProps = TextProps &
	React.ComponentProps<typeof RNText> & {
		ref?: React.RefObject<RNText>;
		asChild?: boolean;
		type?: "default" | "title" | "secondary" | "subtitle" | "link";
	};

const TextClassContext = React.createContext<string | undefined>(undefined);

function CustomText({
	style,
	type = "default",
	className,
	asChild = false,
	...rest
}: ThemedTextProps) {
	const textClass = React.useContext(TextClassContext);
	const Component = asChild ? Slot.Text : RNText;

	return (
		<Component
			style={[{}, style]}
			className={clsx(
				"text-foreground",
				{
					"text-base": type === "default",
					"text-3xl font-extrabold": type === "title",
					"text-2xl font-extrabold": type === "secondary",
					"text-lg font-medium": type === "subtitle",
					"text-sm text-muted-foreground": type === "link",
				},
				textClass,
				className,
			)}
			{...rest}
		/>
	);
}

export { CustomText, TextClassContext };
