"use client";

import "tailwindcss";

import { Box, Button, Flex, Heading, Input, Table, Text } from "@chakra-ui/react";

import { FaMoneyBill } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";
import { GoPlusCircle } from "react-icons/go";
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

    // Eliminar inversión
    const handleDeleteInvestment = (id: number) => {
        if (confirm("¿Estás seguro de que deseas eliminar esta inversión?")) {
            setInvestments(investments.filter(inv => inv.id !== id));
        }
    };

    // Calcular totales
    const totalAmount = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const avgProfitability = investments.length > 0
        ? investments.reduce((sum, inv) => sum + inv.profitability, 0) / investments.length
        : 0;

    return (
        <Flex className="min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-4 sm:py-8 px-2 sm:px-4" style={{ backgroundImage: "url('/images/pattern.jpg')" }}>
            <Box className="w-full max-w-6xl mx-auto" p={{ base: 2, sm: 4 }}>
                <Heading mb={4} as="h1" size={{ base: "xl", md: "2xl" }} className="text-center" display="flex" gap={2} alignItems="center" justifyContent="center" flexWrap="wrap">
                    <FaMoneyBill /> <span>Mi Cartera de Inversiones</span>
                </Heading>

                {/* Resumen */}
                <Box className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4" mb={4}>
                    <Box bg="white" p={{ base: 3, sm: 4 }} shadow="lg" borderRadius="lg">
                        <Text className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-2">Monto Total Invertido</Text>
                        <Text className="text-2xl sm:text-3xl font-bold" color={"var(--parval-green)"} wordBreak="break-word">
                            ${totalAmount.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                        </Text>
                    </Box>
                    <Box bg="white" p={{ base: 3, sm: 4 }} shadow="lg" borderRadius="lg">
                        <Text className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-2">Rentabilidad Promedio</Text>
                        <Text className="text-2xl sm:text-3xl font-bold" color={avgProfitability >= 0 ? 'var(--parval-green)' : 'var(--parval-red)'}>
                            {avgProfitability.toFixed(2)}%
                        </Text>
                    </Box>
                </Box>

                {/* Tabla de inversiones */}
                <Box className="bg-white rounded-lg shadow-lg overflow-hidden mb-4 sm:mb-8">
                    <Box className="overflow-x-auto">
                        <Table.Root variant="outline" size={{ base: "sm", md: "md" }}>
                            <Table.Header>
                                <Table.Row className="bg-gray-100 dark:bg-gray-700">
                                    <Table.ColumnHeader className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs sm:text-sm font-semibold" color="white">
                                        Activo
                                    </Table.ColumnHeader>
                                    <Table.ColumnHeader className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-right text-xs sm:text-sm font-semibold" color="white">
                                        Monto
                                    </Table.ColumnHeader>
                                    <Table.ColumnHeader className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-right text-xs sm:text-sm font-semibold" color="white">
                                        Rent. (%)
                                    </Table.ColumnHeader>
                                    <Table.ColumnHeader className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-center text-xs sm:text-sm font-semibold" color="white">
                                        Acciones
                                    </Table.ColumnHeader>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {investments.map((investment) => (
                                    <Table.Row
                                        key={investment.id}
                                        className="border-b border-gray-200 dark:border-gray-700 parval-yellow-hover transition-colors"
                                    >
                                        <Table.Cell className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 font-medium text-xs sm:text-sm">
                                            <Box className="max-w-[120px] sm:max-w-none truncate">
                                                {investment.asset}
                                            </Box>
                                        </Table.Cell>
                                        <Table.Cell className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-right text-xs sm:text-sm">
                                            <Box className="whitespace-nowrap">
                                                ${investment.amount.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                            </Box>
                                        </Table.Cell>
                                        <Table.Cell className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-right">
                                            <span className={`font-semibold text-xs sm:text-sm ${investment.profitability >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                                {investment.profitability > 0 ? '+' : ''}{investment.profitability.toFixed(1)}%
                                            </span>
                                        </Table.Cell>
                                        <Table.Cell className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-center">
                                            <Button
                                                size={{ base: "xs", sm: "sm" }}
                                                onClick={() => handleDeleteInvestment(investment.id)}
                                                className="hover:opacity-80 transition-opacity parval-red"
                                                display="flex"
                                                gap={1}
                                                alignItems="center"
                                            >
                                                <FaRegTrashCan /> <Box display={{ base: "none", sm: "inline" }}>Eliminar</Box>
                                            </Button>
                                        </Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Root>
                    </Box>
                </Box>

                {/* Formulario para agregar inversión */}
                <Box bg="white" p={{ base: 3, sm: 4 }} shadow="lg" borderRadius="lg" marginTop={4}>
                    <Heading as="h2" size={{ base: "md", sm: "lg" }} mb={{ base: 4, sm: 6 }} display="flex" gap={2} alignItems="center" flexWrap="wrap">
                        <GoPlusCircle /> <span>Agregar Nueva Inversión</span>
                    </Heading>

                    <form onSubmit={handleAddInvestment}>
                        <Box className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4" mb={{ base: 4, sm: 6 }}>
                            <Box>
                                <label className="block text-sm font-medium mb-2">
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
                            </Box>

                            <Box>
                                <label className="block text-sm font-medium mb-2">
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
                            </Box>

                            <Box>
                                <label className="block text-sm font-medium mb-2">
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
                            </Box>
                        </Box>

                        <Button
                            marginTop={{ base: 2, sm: 4 }}
                            type="submit"
                            colorScheme="blue"
                            size={{ base: "md", sm: "lg" }}
                            className="w-full md:w-auto parval-yellow"
                            display="flex"
                            gap={2}
                            alignItems="center"
                            justifyContent="center"
                        >
                            <GoPlusCircle /> Agregar Inversión
                        </Button>
                    </form>
                </Box>
            </Box>
        </Flex >
    );
}
