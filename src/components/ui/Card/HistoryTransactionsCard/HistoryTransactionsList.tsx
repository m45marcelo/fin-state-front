import { HistoryTransactionItemList } from "./HistoryTransactionItemList"

export const HistoryTransactionsList = () => {
    return(
        <ul className="min-h-[11.25rem] flex flex-col gap-[0.6875rem]">
            <HistoryTransactionItemList name="Salário" type="Income" category="Salário" date="10/10/25" value={4250.12}/>
            <HistoryTransactionItemList name="Salário" type="Expense" category="Supermercado" date="10/10/25" value={4250.12}/>
            <HistoryTransactionItemList name="Salário" type="Expense" category="Entretenimento" date="10/10/25" value={4250.12}/>
            <HistoryTransactionItemList name="Salário" type="Expense" category="Entretenimento" date="10/10/25" value={4250.12}/>
            <HistoryTransactionItemList name="Salário" type="Expense" category="Entretenimento" date="10/10/25" value={4250.12}/>
        </ul>
    )
}