"use client";

import { Button, Heading, Input, Table, Text } from "@chakra-ui/react";

import { useState } from "react";

// Tipo de inversión
interface Investment {
    id: number;
    asset: string;
    amount: number;
    profitability: number;
}

// Datos mock iniciales
const initialInvestments: Investment[] = [
    { id: 1, asset: "Acciones Apple", amount: 5000, profitability: 12.5 },
    { id: 2, asset: "Bonos del Tesoro", amount: 10000, profitability: 4.2 },
    { id: 3, asset: "Fondo Indexado S&P 500", amount: 15000, profitability: 8.7 },
    { id: 4, asset: "Criptomonedas (BTC)", amount: 3000, profitability: -5.3 },
];

export default function Home() {
    const [investments, setInvestments] = useState<Investment[]>(initialInvestments);
    const [asset, setAsset] = useState("");
    const [amount, setAmount] = useState("");
    const [profitability, setProfitability] = useState("");

    // Agregar nueva inversión
    const handleAddInvestment = (e: React.FormEvent) => {
        e.preventDefault();

        if (!asset || !amount || !profitability) {
            alert("Por favor completa todos los campos");
            return;
        }

        const newInvestment: Investment = {
            id: Date.now(),
            asset,
            amount: parseFloat(amount),
            profitability: parseFloat(profitability),
        };

        setInvestments([...investments, newInvestment]);

        // Limpiar formulario
        setAsset("");
        setAmount("");
        setProfitability("");
    };

    // Calcular totales
    const totalAmount = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const avgProfitability = investments.length > 0
        ? investments.reduce((sum, inv) => sum + inv.profitability, 0) / investments.length
        : 0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <Heading as="h1" size="2xl" className="text-center mb-8 text-gray-800 dark:text-white">
                    📊 Mi Cartera de Inversiones
                </Heading>

                {/* Resumen */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                        <Text className="text-gray-600 dark:text-gray-400 text-sm mb-2">Monto Total Invertido</Text>
                        <Text className="text-3xl font-bold text-green-600 dark:text-green-400">
                            ${totalAmount.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                        </Text>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                        <Text className="text-gray-600 dark:text-gray-400 text-sm mb-2">Rentabilidad Promedio</Text>
                        <Text className={`text-3xl font-bold ${avgProfitability >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {avgProfitability.toFixed(2)}%
                        </Text>
                    </div>
                </div>

                {/* Tabla de inversiones */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-8">
                    <div className="overflow-x-auto">
                        <Table.Root variant="outline" className="w-full">
                            <Table.Header>
                                <Table.Row className="bg-gray-100 dark:bg-gray-700">
                                    <Table.ColumnHeader className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                                        Activo
                                    </Table.ColumnHeader>
                                    <Table.ColumnHeader className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-200">
                                        Monto Invertido
                                    </Table.ColumnHeader>
                                    <Table.ColumnHeader className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-200">
                                        Rentabilidad (%)
                                    </Table.ColumnHeader>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {investments.map((investment) => (
                                    <Table.Row
                                        key={investment.id}
                                        className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        <Table.Cell className="px-6 py-4 text-gray-800 dark:text-gray-200 font-medium">
                                            {investment.asset}
                                        </Table.Cell>
                                        <Table.Cell className="px-6 py-4 text-right text-gray-800 dark:text-gray-200">
                                            ${investment.amount.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                                        </Table.Cell>
                                        <Table.Cell className="px-6 py-4 text-right">
                                            <span className={`font-semibold ${investment.profitability >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                                {investment.profitability > 0 ? '+' : ''}{investment.profitability.toFixed(2)}%
                                            </span>
                                        </Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Root>
                    </div>
                </div>

                {/* Formulario para agregar inversión */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <Heading as="h2" size="lg" className="mb-6 text-gray-800 dark:text-white">
                        ➕ Agregar Nueva Inversión
                    </Heading>

                    <form onSubmit={handleAddInvestment}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Activo
                                </label>
                                <Input
                                    type="text"
                                    value={asset}
                                    onChange={(e) => setAsset(e.target.value)}
                                    placeholder="Ej: Acciones Tesla"
                                    className="w-full"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Monto ($)
                                </label>
                                <Input
                                    type="number"
                                    step="0.01"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="Ej: 5000"
                                    className="w-full"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Rentabilidad (%)
                                </label>
                                <Input
                                    type="number"
                                    step="0.01"
                                    value={profitability}
                                    onChange={(e) => setProfitability(e.target.value)}
                                    placeholder="Ej: 12.5"
                                    className="w-full"
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            colorScheme="blue"
                            size="lg"
                            className="w-full md:w-auto"
                        >
                            Agregar Inversión
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
