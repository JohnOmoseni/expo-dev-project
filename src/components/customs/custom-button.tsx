import { NAV_THEME } from "@/src/constants/Colors";
import { cva, type VariantProps } from "class-variance-authority";
import cn from "clsx";
import React, { ReactNode } from "react";
import {
	ActivityIndicator,
	Pressable,
	TouchableOpacity,
	View,
} from "react-native";
import { CustomText, TextClassContext } from "./custom-text";

const buttonVariants = cva("group flex-row-center", {
	variants: {
		variant: {
			outline:
				"border border-border bg-background web:hover:bg-accent web:hover:text-accent-foreground active:bg-accent",
			default:
				"bg-primary border border-primary web:hover:opacity-80 active:opacity-80 rounded-sm active:opacity-90 w-full",
			link: "web:underline-offset-4 web:hover:underline web:focus:underline",
			ghost: "cursor-pointer",
		},
		size: {
			default: "px-4 py-2 min-h-[62px] native:h-14",
			lg: "px-6 py-2 min-h-[62px] native:h-14",
			icon: "h-10 w-10",
			ghost: "",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "default",
	},
});

const buttonTextVariants = cva("font-opensans-semibold", {
	variants: {
		textVariant: {
			default: "text-primary-foreground",
			outline: "group-active:text-accent-foreground",
			link: "text-primary group-active:underline",
		},
		textSize: {
			default: "text-lg native:text-lg",
			lg: "native:text-lg",
			icon: "",
			badge: "",
		},
	},
	defaultVariants: {
		textVariant: "default",
		textSize: "default",
	},
});

type ButtonProps = React.ComponentProps<typeof Pressable> &
	React.ComponentProps<typeof TouchableOpacity> &
	VariantProps<typeof buttonVariants> &
	VariantProps<typeof buttonTextVariants> &
	Partial<{
		buttonType: "pressable" | "touchable" | "link";
		icon: ReactNode;
		children: ReactNode;
		containerClassName: string;
		isLoading: boolean;
		renderElement: ReactNode;
	}>;

function CustomButton({
	ref,
	className,
	containerClassName,
	variant,
	textSize,
	textVariant,
	buttonType,
	size,
	icon,
	children,
	isLoading,
	renderElement,
	...props
}: ButtonProps) {
	const Component = buttonType === "pressable" ? Pressable : TouchableOpacity;
	return (
		<TextClassContext.Provider
			value={buttonTextVariants({ className, textVariant, textSize })}
		>
			{buttonType === "link" ? (
				<Component
					className={cn(
						props.disabled && "opacity-50 web:pointer-events-none",
						buttonVariants({ variant, size }),
						containerClassName,
					)}
					ref={ref}
					role="button"
					activeOpacity={0.7}
					{...props}
				/>
			) : (
				<Component
					className={cn(
						props.disabled && "opacity-50",
						icon && "gap-2.5",
						buttonVariants({ variant, size }),
						containerClassName,
					)}
					ref={ref}
					role="button"
					{...(buttonType !== "pressable" && { activeOpacity: 0.7 })}
					{...props}
				>
					{icon}
					{renderElement ? (
						renderElement
					) : (
						<View>
							{isLoading ? (
								<ActivityIndicator
									size="small"
									color={NAV_THEME["dark"].primary}
								/>
							) : (
								<CustomText>{children}</CustomText>
							)}
						</View>
					)}
				</Component>
			)}
		</TextClassContext.Provider>
	);
}

export { buttonTextVariants, buttonVariants, CustomButton };
export type { ButtonProps };

