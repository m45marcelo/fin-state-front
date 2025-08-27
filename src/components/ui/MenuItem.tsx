'use client';
import { MdDashboard, MdReceiptLong, MdEventRepeat, MdSavings, MdAnalytics } from "react-icons/md";
import Link from 'next/link';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';

const links = [
    { name: 'Dashboard', href: '/', icon: MdDashboard },
    { name: 'Transações', href: '/transacoes', icon: MdReceiptLong },
    { name: 'Assinaturas', href: '/assinaturas', icon: MdEventRepeat },
    { name: 'Orçamentos', href: '/orcamentos', icon: MdSavings },
    { name: 'Análise', href: '/analise', icon: MdAnalytics}
]

export const MenuItem = () => {
    const pathname = usePathname();
    return (
        <nav className='flex flex-col gap-sidebar-gap'>
            {
                links.map((item) => {
                    const LinkIcon = item.icon;
                    return (
                        <Link 
                            key={item.name} 
                            href={item.href}
                            className={clsx(
                                'flex items-center py-[10px] px-3 text-gray-600 hover:bg-gray-100 rounded-lg',
                                {
                                    'bg-indigo-100 text-indigo-600 text-[15px] hover:bg-indigo-100 font-medium': pathname === item.href
                                }
                            )}
                            >
                            <LinkIcon className='mr-3' size={22}/>
                            {item.name}
                        </Link>
                    )
                })
            }
        </nav>
    )
}