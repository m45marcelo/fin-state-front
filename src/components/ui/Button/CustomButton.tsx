import clsx from "clsx";
import type { IconType } from "react-icons";
import styles from "@/components/ui/Button/CustomButton.module.css";
import type { MouseEventHandler } from "react";

interface CustomButtonProps {
	type: "button" | "submit" | "reset" | undefined;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	title: string;
	isPrimary: boolean;
	stylesButton?: string;
	iconButton?: IconType;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
	type,
	onClick,
	title,
	isPrimary,
	stylesButton,
	iconButton,
}) => {
	const IconButton = iconButton;

	return (
		<button
			onClick={onClick}
			type={type}
			className={clsx(stylesButton, {
				[styles.btn_primary]: isPrimary,
				[styles.btn_secundary]: isPrimary === false,
			})}
		>
			{IconButton && <IconButton size={16} className="mr-2" />}
			{title}
		</button>
	);
};
