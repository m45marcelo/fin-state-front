import { formatCurrency } from "@/utils/formatCurrency";
import clsx from "clsx";
import type { IconType } from "react-icons";


interface CardInfoProps {
	title: string;
	value: number;
	icon: IconType;
	textColor: string;
	iconColor: string;
}

export const CardInfo: React.FC<CardInfoProps> = ({value, title, icon, textColor, iconColor}) => {
	const ItemIcon = icon;
	return (
        <div className="bg-white p-[1.375rem] w-[15.5625rem] h-[6.0625rem] shadow-[0_4px_6px_-1px_rgba(0,_0,_0,_0.1)] rounded-2xl">
			<header className="flex w-full justify-between items-center mb-[0.125rem] ">
				<span className={clsx("text-[0.8125rem] font-medium", textColor)}>{title}</span>
				<ItemIcon size={22} color={iconColor}/>
			</header>
            <span className={clsx("text-text-value-card font-medium", textColor
			)}>{formatCurrency(value)}</span>
        </div>
    )
};
