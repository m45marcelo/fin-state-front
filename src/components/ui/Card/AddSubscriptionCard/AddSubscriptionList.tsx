import type { Subscription } from "@/domain/entities/subscription"
import { AddSubscriptionItemList } from "./AddSubscriptionItemList"

export const AddSubscriptionList = () => {
    const mockItems: Subscription[] = [
        {
            id: "1",
            description: "Ebac",
            value: 333.33,
            status: "Pendente",
            category: "Educação",
            startDate: new Date("2025-10-15"),
            frequency: "Mensal",
            nextPayment: new Date("2025-10-25")
        },
        {
            id: "2",
            description: "Spotify",
            value: 333.33,
            status: "Pendente",
            category: "Música",
            startDate: new Date("2025-10-15"),
            frequency: "Mensal",
            nextPayment: new Date("2025-10-25")
        },
        {
            id: "3",
            description: "Netflix",
            value: 19.33,
            status: "Pendente",
            category: "Entretenimento",
            startDate: new Date("2025-10-15"),
            frequency: "Mensal",
            nextPayment: new Date("2025-10-25")
        }

    ]
    return(
        <ul className="h-[292px] flex flex-col gap-[0.625rem] overflow-y-auto">
            {
                mockItems.map((item) => (
                    <AddSubscriptionItemList key={item.id} name={item.description} category={item.category} data={item.nextPayment} price={item.value} status={item.status}/>
                ))
            }
        </ul>
    )
}