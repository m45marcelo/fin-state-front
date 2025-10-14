'use client';
import '@/app/globals.css';
import { MdDashboard, MdReceiptLong, MdEventRepeat, MdSavings, MdAnalytics, MdOutlineLogin } from "react-icons/md";
import { usePathname } from 'next/navigation';
import { CustomButton } from '../ui/Button/CustomButton';

const links = [
    { name: 'Dashboard', href: '/', icon: MdDashboard },
    { name: 'Transações', href: '/transacoes', icon: MdReceiptLong },
    { name: 'Assinaturas', href: '/assinaturas', icon: MdEventRepeat },
    { name: 'Orçamentos', href: '/orcamentos', icon: MdSavings },
    { name: 'Análise', href: '/analise', icon: MdAnalytics}
]

export const Header = () => {
    const pathname = usePathname();
    return(
        <header className="flex justify-between h-10 w-full mb-[20px]">
            {
                links.map((item) => {
                    if(pathname === item.href){
                        return <h1 key={item.name} className="h1">{item.name}</h1>
                    }
                })
            }
            <CustomButton type='button' title='Entrar' isPrimary iconButton={MdOutlineLogin} stylesButton='bg-indigo-500 hover:bg-indigo-600'/>
        </header>
    )
}