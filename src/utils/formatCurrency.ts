export const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);
};

export function formatCurrencyInput(value: string | number): string {
    // garante que trabalharemos com número
    const numberValue = Number(
        typeof value === "string"
            ? value.replace(/\D/g, "") // remove tudo que não for dígito
            : value
    );

    // se não houver nada, retorna string vazia
    if (!numberValue) return "";

    // divide por 100 para ter duas casas decimais (ex: 100000 -> 1000.00)
    const valorComDecimais = numberValue / 100;

    return valorComDecimais.toLocaleString("pt-BR");
}
