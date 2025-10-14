import { Header } from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import { ModalAddSubscriptionCard } from "@/components/ui/Modal/ModalAddSubscription/ModalAddSubscription";
import { ModalDeleteTransaction } from "@/components/ui/Modal/ModalDeleteTransaction/ModalDeleteTransaction";

const Layout = ({ children }: { children: React.ReactNode}) => {
    return(
        <div className="flex h-screen">
            <Sidebar/>
            <div className="flex-1 flex flex-col p-8 overflow-auto ml-[14.0625rem]">
                <Header/>
                <main className="flex flex-col w-full gap-8 justify-center">
                    {children}
                </main>
            </div>
            <ModalAddSubscriptionCard/>
            <ModalDeleteTransaction/>
        </div>
    )
}

export default Layout;