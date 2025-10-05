import { AddSubscriptionItemList } from "./AddSubscriptionItemList"

export const AddSubscriptionList = () => {
    return(
        <ul className="h-[18.25rem] flex flex-col gap-[0.625rem] overflow-y-auto">
            <AddSubscriptionItemList name="Ebac" category="Educação" data="10 de Novembro" price={123.39} status="Pendente"/>
            <AddSubscriptionItemList name="Spotfy" category="Música" data="01 de Novembro" price={123.39} status="Paga"/>
            <AddSubscriptionItemList name="Netflix" category="Entretenimento" data="03 de Novembro" price={23.39} status="Paga"/>
            <AddSubscriptionItemList name="Spotfy" category="Música" data="01 de Novembro" price={123.39} status="Paga"/>
            <AddSubscriptionItemList name="Netflix" category="Entretenimento" data="03 de Novembro" price={23.39} status="Paga"/>
            
        </ul>
    )
}