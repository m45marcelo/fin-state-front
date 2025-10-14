import clsx from "clsx";
import type { JSX } from "react";
import { MdArrowDownward, MdArrowUpward } from "react-icons/md";
import { CustomText } from "../../TextComponents/CustomText";
import { formatCurrency } from "@/utils/formatCurrency";

interface HistoryTransactionItemListProps {
    name: string;
    type: "Expense" | "Income";
    category: string;
    date: string;
    value: number;
}

export const HistoryTransactionItemList: React.FC<
    HistoryTransactionItemListProps
> = ({ ...props }) => {
    let ItemIcom: JSX.Element | null = null;
    if (props.type === "Income")
        ItemIcom = <MdArrowUpward size={20} className="text-green-600" />;
    if (props.type === "Expense")
        ItemIcom = <MdArrowDownward size={20} className="text-red-600" />;
    return (
        <li
            className={clsx(
                "h-[3.9375rem] p-3 w-full flex items-center justify-between rounded-lg",
                {
                    "bg-red-50": props.type === "Expense",
                    "bg-green-50": props.type === "Income",
                }
            )}
        >
            <div className="flex">
                <div
                    className={clsx(
                        " w-[2.1875rem] h-[2.5625rem] rounded-full flex items-center justify-center mr-3",
                        {
                            "bg-red-100": props.type === "Expense",
                            "bg-green-100": props.type === "Income",
                        }
                    )}
                >
                    {ItemIcom}
                </div>
                <div className="w-[23.125rem] flex flex-col">
                    <CustomText className="font-medium text-gray-700">
                        {props.name}
                    </CustomText>
                    <div className="flex">
                        <CustomText className="text-gray-700 font-normal text-[0.6875rem]">
                            {`${props.category} | ${props.date}`}
                        </CustomText>
                    </div>
                </div>
            </div>
            <div>
                {props.type === "Income" && (
                    <CustomText className="text-sm font-medium text-green-600">{`+${formatCurrency(props.value)}`}</CustomText>
                )}
                {props.type === "Expense" && (
                    <CustomText className="text-sm font-medium text-red-600">{`-${formatCurrency(props.value)}`}</CustomText>
                )}
            </div>
        </li>
    );
};
