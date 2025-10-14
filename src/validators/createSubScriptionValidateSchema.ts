import * as z from "zod";

export const createSubscriptionValidateSchema = z.object({
	description: z
		.string()
		.min(1, "A descrição deve ter pelo menos 1 caractere")
		.max(100, "A descrição deve ter no máximo 100 caracteres")
		.trim(),
	value: z.coerce
		.number("O valor não pode estar vázio")
		.positive("O valor deve ser positivo"),
	category: z.enum(["Entretenimento", "Música", "Tecnologia", "Educação"], {
		error: "Categoria inválida",
	}),
	startDate: z
		.string("Data de início é obrigatória")
		.min(1, "Data de início é obrigatória" ),
	frequency: z.enum(["Mensal", "Semanal"], {
		error: "Frequência inválida",
	}),
	nextPayment: z
		.string( "Próxima data de pagamento é obrigatória")
		.min(1,"Próxima data de pagamento é obrigatória"),
});

export type CreateSubscriptionTypeSchema = z.infer<typeof createSubscriptionValidateSchema>