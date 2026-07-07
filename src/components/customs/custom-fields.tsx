import { cn } from "@/lib/utils";
import { isIos } from "@/src/constants";
import { Eye, EyeOff } from "lucide-react-native";
import React, { useState } from "react";
import {
	Keyboard,
	KeyboardAvoidingView,
	Text,
	TextInputProps,
	TouchableOpacity,
	TouchableWithoutFeedback,
	View,
} from "react-native";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { CustomText } from "./custom-text";

interface InputFieldProps extends TextInputProps {
	label?: string;
	labelStyles?: string;
	inputContainerStyles?: string;
	inputClassName?: string;
	value?: string;
	name?: string;
	placeholder?: string;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
	required?: boolean;
	secureText?: boolean;
	onChangeText?: (text: string) => void;
}

export const InputField = ({
	label,
	labelStyles,
	inputContainerStyles,
	inputClassName,
	value,
	placeholder,
	leftIcon,
	rightIcon,
	required,
	secureText,
	onChangeText,
	...props
}: InputFieldProps) => {
	const [showPassword, setShowPassword] = useState(false);

	return (
		<KeyboardAvoidingView behavior={isIos ? "padding" : "height"}>
			<TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
				<View className="flex flex-col gap-2 w-full">
					{label && (
						<Label className={cn("text-sm font-opensans-bold", labelStyles)}>
							{label}
							{required && (
								<CustomText className="text-sm text-red-500 font-opensans-bold">
									{" "}
									*
								</CustomText>
							)}
						</Label>
					)}

					<View className={cn("relative", inputContainerStyles)}>
						<Input
							placeholder={placeholder}
							placeholderTextColor="#aaa"
							value={value}
							onChangeText={onChangeText}
							secureTextEntry={secureText && !showPassword}
							keyboardType={props.keyboardType}
							{...props}
							className={cn(
								"h-[54px] pl-3.5",
								"focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
								leftIcon ? "pl-10" : "",
								rightIcon ? "pr-10" : "",
								inputClassName,
							)}
						/>

						{leftIcon && (
							<View className="absolute left-3.5 z-10 top-1/2 -translate-y-1/2">
								{leftIcon}
							</View>
						)}

						{rightIcon && secureText ? (
							<TouchableOpacity
								onPress={() => setShowPassword(!showPassword)}
								className="absolute right-3.5 top-1/2 -translate-y-1/2"
							>
								{showPassword ? (
									<Eye size={20} color="#6b7280" />
								) : (
									<EyeOff size={20} color="#6b7280" />
								)}
							</TouchableOpacity>
						) : (
							rightIcon && (
								<View className="absolute right-3.5 top-1/2 -translate-y-1/2">
									{rightIcon}
								</View>
							)
						)}
					</View>
				</View>
			</TouchableWithoutFeedback>
		</KeyboardAvoidingView>
	);
};

interface TextAreaFieldProps {
	label?: string;
	labelStyles?: string;
	placeholder: string;
	className?: string;
	name?: string;
	value?: string;
	onChangeText?: (text: string) => void;
	error?: string;
	touched?: boolean;
	disabled?: boolean;
	required?: boolean;
}

export const TextAreaField = ({
	label,
	labelStyles,
	placeholder,
	className,
	value,
	onChangeText,
	error,
	touched,
	disabled,
	required,
}: TextAreaFieldProps) => {
	return (
		<View className="space-y-2">
			{label && (
				<Label className={cn("text-sm font-opensans-bold", labelStyles)}>
					{label}
					{required && <Text className="text-red-500"> *</Text>}
				</Label>
			)}

			<Input
				multiline
				editable={!disabled}
				placeholder={placeholder}
				value={value}
				onChangeText={onChangeText}
				className={cn("h-28 p-3", className)}
			/>

			{touched && error && (
				<Text className="text-red-500 text-xs">{error}</Text>
			)}
		</View>
	);
};
