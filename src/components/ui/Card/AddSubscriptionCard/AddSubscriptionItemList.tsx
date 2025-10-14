"use client";
import clsx from "clsx";
import { type JSX, useState } from "react";
import {
	MdCategory,
	MdDevices,
	MdEdit,
	MdMovie,
	MdMusicNote,
	MdNotificationImportant,
	MdSchool,
	MdDelete
} from "react-icons/md";
import type { StatusSubscription, SubscriptionsCategories } from "@/types";
import { CustomText } from "../../TextComponents/CustomText";
import { useAppDispatch } from "@/hooks";
import { openModal } from "@/store/slices/modalSlice";

interface AddSubscriptionItemListProps {
	name: string;
	category: SubscriptionsCategories;
	data: Date;
	price: number;
	status: StatusSubscription;
}
export const AddSubscriptionItemList: React.FC<
	AddSubscriptionItemListProps
> = ({ ...props }) => {
	const dispatch = useAppDispatch();
	const [statusSubscription, setStatusSubscription] =
		useState<StatusSubscription>("Pendente");

	function handleChangeStatusSubscription() {
		setStatusSubscription((prev) =>
			prev === "Pendente" ? "Pago" : "Pendente",
		);
	}

	let ItemIcom: JSX.Element | null = null;
	if (props.category === "Música")
		ItemIcom = <MdMusicNote size={20} className="text-green-600" />;
	if (props.category === "Entretenimento")
		ItemIcom = <MdMovie size={20} className="text-blue-600" />;
	if (props.category === "Tecnologia")
		ItemIcom = <MdDevices size={20} className="text-yellow-600" />;
	if (props.category === "Educação")
		ItemIcom = <MdSchool size={20} className="text-red-600" />;

	return (
		<li className="h-[70pxpx] p-[0.625rem] w-full bg-gray-50 rounded-lg flex items-center">
			<div
				className={clsx(
					" w-[2.1875rem] h-[41px] rounded-full flex items-center justify-center mr-4",
					{
						"bg-blue-100": props.category === "Entretenimento",
						"bg-red-100": props.category === "Educação",
						"bg-green-100": props.category === "Música",
						"bg-yellow-100": props.category === "Tecnologia",
					},
				)}
			>
				{ItemIcom}
			</div>

			<div className="w-[36.25rem] flex justify-between">
				<div className="flex flex-col">
					<CustomText className="text-[0.9375rem] font-medium text-gray-800">
						{props.name}
					</CustomText>

					<div className="flex items-center">
						<MdCategory size={14} className="text-gray-400 mr-1" />
						<CustomText className="text-[13px] text-gray-500 flex items-center ">
							{props.category}
						</CustomText>
					</div>

					<div className="flex items-center">
						<MdNotificationImportant
							size={14}
							className="text-yellow-500 mr-1"
						/>
						<CustomText className="text-[13px] text-gray-500 flex items-center ">
							Próximo Pagamento: {props.data.toLocaleDateString()}
						</CustomText>
					</div>
				</div>

				<div className="flex gap-4 items-center">
					<CustomText className="text-sm font-medium text-red-600 w-auto">
						-R$ {props.price}
					</CustomText>
					<button
						type="button"
						onClick={() => handleChangeStatusSubscription()}
						className={clsx(
							"h-[1.9375rem] transition-all duration-400 ease-in-out w-[8rem] overflow-hidden flex justify-center relative items-center gap-1 rounded-xl",
							{
								"bg-yellow-100": statusSubscription === "Pendente",
								"bg-green-100": statusSubscription === "Pago",
							},
						)}
					>
						<CustomText
							className={clsx(
								`
                            text-[0.6875rem] absolute left-2 transition-all duration-400 ease-in py-1 px-2 cursor-pointer font-medium bg-[#ffff] rounded-xl shadow-[0_2px_4px_rgba(0,_0,_0,_0.1)]`,
								{
									"text-yellow-600 translate-x-0":
										statusSubscription === "Pendente",
									"text-green-600 translate-x-[70px]":
										statusSubscription === "Pago",
								},
							)}
						>
							{statusSubscription}
						</CustomText>
						<CustomText className="text-[0.6875rem] text-gray-400 py-1 px-2 cursor-pointer font-medium rounded-xl">
							Pendente
						</CustomText>
						<CustomText className="text-[0.6875rem] text-gray-400 py-1 px-2 cursor-pointer font-medium rounded-xl">
							Pago
						</CustomText>
					</button>
					<div>
					<button type="button" className="text-gray-400 hover:text-gray-600">
						<MdEdit size={22} />
					</button>
					<button onClick={() => dispatch(openModal("deleteTransaction"))} type="button" className="text-gray-400 ml-2 hover:text-red-600">
						<MdDelete size={22}/>
					</button>
					</div>
				</div>
			</div>
		</li>
	);
};
