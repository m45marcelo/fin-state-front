import { CustomText } from "../../TextComponents/CustomText";
import { TitleCardH2 } from "../../TextComponents/TittleCardH2";
import { HistoryTransactionsList } from "./HistoryTransactionsList";

export const HistoryTransactionsContainer = () => {
	return (
		<div className="bg-white flex flex-col w-full max-w-[1056px]  gap-[1.3125rem] p-[1.3125rem] justify-center shadow-[0_4px_6px_-1px_rgba(0,_0,_0,_0.1)] rounded-2xl">
			<div className="flex justify-between">
				<TitleCardH2>Ultimas Transações</TitleCardH2>
				<CustomText className="text-indigo-600 text-xs font-semibold w-auto cursor-pointer">
					Ver Tudo
				</CustomText>
			</div>
			<HistoryTransactionsList />
		</div>
	);
};
