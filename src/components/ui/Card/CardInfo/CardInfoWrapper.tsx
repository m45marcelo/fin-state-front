import {
    MdAccountBalanceWallet,
    MdAttachMoney,
    MdCreditCard,
    MdReceipt,
} from "react-icons/md";
import { CardInfo } from "./CardInfo";

const infoCards = [
    {
        title: "Saldo Atual",
        value: 1470.0,
        icon: MdAttachMoney,
        textColor: "text-gray-800",
        iconColor: "#1f2937",
    },
    {
        title: "Receitas Totais",
        value: 3000.0,
        icon: MdAccountBalanceWallet,
        textColor: "text-green-700",
        iconColor: "#16a34a",
    },
    {
        title: "Despesas Totais",
        value: 1530.0,
        icon: MdReceipt,
        textColor: "text-red-700",
        iconColor: "#ef4444",
    },
    {
        title: "Limite de Gastos",
        value: 700.0,
        icon: MdCreditCard,
        textColor: "text-indigo-700",
        iconColor: "rgb(99 102 241)",
    },
];

export const CardInfoWrapper = () => {
    return (
        <div className="w-full flex gap-[1.5625rem] justify-center">
            {infoCards.map((item) => {
                return (
                    <CardInfo
                        key={item.title}
                        title={item.title}
                        value={item.value}
                        icon={item.icon}
                        textColor={item.textColor}
                        iconColor={item.iconColor}
                    />
                );
            })}
        </div>
    );
};
