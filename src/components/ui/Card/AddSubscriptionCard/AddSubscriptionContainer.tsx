"use client"
import { CustomButton } from "../../Button/CustomButton"
import { TitleCardH2 } from "../../TextComponents/TittleCardH2"
import { MdAdd } from "react-icons/md";
import { AddSubscriptionList } from "./AddSubscriptionList";
import { CustomText } from "../../TextComponents/CustomText";
import { useAppDispatch } from "@/hooks";
import { openModal } from "@/store/slices/modalSlice";

export const AddSubscriptionContainer = () => {
    const dispatch = useAppDispatch();
    return(
        <div className="bg-white flex flex-col justify-center items-center p-[1.3125rem] h-full w-full max-w-[43.8125rem] shadow-[0_4px_6px_-1px_rgba(0,_0,_0,_0.1)] rounded-2xl">
            <div className="w-full flex items-center mb-4 justify-between">
                <TitleCardH2 className="block">Assinaturas e Despesas Recorrentes</TitleCardH2>
                <CustomText className="text-indigo-600 text-xs font-semibold w-auto cursor-pointer">Ver mais</CustomText>
            </div>
            <AddSubscriptionList />
            <CustomButton onClick={() => dispatch(openModal("addSubscription"))} type="button" iconButton={MdAdd} title="Nova Assinatura" isPrimary stylesButton="text-[0.8125rem] w-full bg-indigo-500  hover:bg-indigo-600"/>
        </div>
    )
}