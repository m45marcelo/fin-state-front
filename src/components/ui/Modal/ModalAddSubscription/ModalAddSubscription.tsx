"use client"
import { CardModalAddSubscription } from "./CardModalAddSubscription";
import { useAppDispatch } from "@/hooks";
import { closeModal } from "@/store/slices/modalSlice";
import { ModalBackground } from "../ModalBackground";

export const ModalAddSubscriptionCard = () => {
    const dispatch = useAppDispatch()
    return(
        <ModalBackground modalName="addSubscription">
            <CardModalAddSubscription closeModal={()=> dispatch(closeModal())}/>
        </ModalBackground>
    )
}

