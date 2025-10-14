"use client";

import { Box, Button, Flex, Heading, Input, Text, VStack } from "@chakra-ui/react";

import { FaMoneyBill } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";
import { GoPlusCircle } from "react-icons/go";
import { MdLogout, MdTrendingUp } from "react-icons/md";
import { HiCurrencyDollar } from "react-icons/hi";
import Swal from "sweetalert2";
import router from "next/router";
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
    { id: 4, asset: "Pedro Hernandez", amount: 3000, profitability: -5.3 },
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
            Swal.fire({
                icon: "warning",
                title: "Campos incompletos",
                text: "Por favor completa todos los campos",
                confirmButtonColor: "#3085d6"
            });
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

        // Mostrar toast de éxito
        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "¡Inversión agregada exitosamente!",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true
        });
    };

    // Eliminar inversión
    const handleDeleteInvestment = (id: number) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "¿Deseas eliminar esta inversión?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                setInvestments(investments.filter(inv => inv.id !== id));
                Swal.fire({
                    title: "¡Eliminada!",
                    text: "La inversión ha sido eliminada.",
                    icon: "success",
                    confirmButtonColor: "#3085d6"
                });
            }
        });
    };

    // Calcular totales
    const totalAmount = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const avgProfitability = investments.length > 0
        ? investments.reduce((sum, inv) => sum + inv.profitability, 0) / investments.length
        : 0;

    return (
        <Flex className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" style={{ backgroundImage: "url('/images/pattern.jpg')" }} flexDirection="column">
            {/* Header */}
            <Flex
                as="header"
                bg="white"
                px={{ base: 4, md: 6 }}
                py={3}
                alignItems="center"
                justifyContent="space-between"
                borderBottom="1px solid"
                borderColor="gray.200"
                shadow="sm"
            >
                {/* Logo y título */}
                <Flex alignItems="center" gap={3}>
                    <Flex
                        w="40px"
                        h="40px"
                        borderRadius="md"
                        bg="gray.800"
                        color="white"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="xl"
                    >
                        <FaMoneyBill />
                    </Flex>
                    <Box>
                        <Text fontWeight="bold" fontSize="md" lineHeight="1.2">
                            MiniCartera
                        </Text>
                        <Text fontSize="xs" color="gray.600">
                            Panel de Asesor
                        </Text>
                    </Box>
                </Flex>

                {/* Botón Cerrar Sesión */}
                <Button
                    variant="ghost"
                    size="sm"
                    display="flex"
                    gap={2}
                    alignItems="center"
                    _hover={{ bg: "gray.100" }}
                    onClick={() => { router.push("/") }}
                >
                    <MdLogout />
                    <Text display={{ base: "none", sm: "block" }}>Cerrar Sesión</Text>
                </Button>
            </Flex>

            {/* Contenido principal */}
            <Flex direction="column" align="center" flex="1" w="full" py={{ base: 4, sm: 8 }}>
                <Box className="w-full max-w-6xl" px={{ base: 2, sm: 4 }}>
                    {/* Resumen */}
                    <Box className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4" mb={4}>
                        {/* Monto Total Invertido */}
                        <Box 
                            bg="white" 
                            p={{ base: 4, sm: 5 }} 
                            shadow="lg" 
                            borderRadius="xl"
                            position="relative"
                            overflow="hidden"
                            _hover={{ shadow: "xl", transform: "translateY(-2px)" }}
                            transition="all 0.3s"
                        >
                            {/* Icono de fondo decorativo */}
                            <Box
                                position="absolute"
                                top="-10px"
                                right="-10px"
                                fontSize="80px"
                                opacity="0.1"
                                color="var(--parval-green)"
                            >
                                <HiCurrencyDollar />
                            </Box>
                            
                            <Flex alignItems="center" gap={3} mb={2}>
                                <Flex
                                    w="48px"
                                    h="48px"
                                    borderRadius="lg"
                                    bg="green.50"
                                    color="var(--parval-green)"
                                    alignItems="center"
                                    justifyContent="center"
                                    fontSize="2xl"
                                >
                                    <HiCurrencyDollar />
                                </Flex>
                                <Text 
                                    className="text-gray-600 dark:text-gray-400" 
                                    fontSize={{ base: "sm", sm: "md" }}
                                    fontWeight="medium"
                                >
                                    Monto Total Invertido
                                </Text>
                            </Flex>
                            
                            <Text 
                                className="text-2xl sm:text-3xl font-bold" 
                                color={"var(--parval-green)"} 
                                wordBreak="break-word"
                                ml="60px"
                            >
                                ${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </Text>
                        </Box>

                        {/* Rentabilidad Promedio */}
                        <Box 
                            bg="white" 
                            p={{ base: 4, sm: 5 }} 
                            shadow="lg" 
                            borderRadius="xl"
                            position="relative"
                            overflow="hidden"
                            _hover={{ shadow: "xl", transform: "translateY(-2px)" }}
                            transition="all 0.3s"
                        >
                            {/* Icono de fondo decorativo */}
                            <Box
                                position="absolute"
                                top="-10px"
                                right="-10px"
                                fontSize="80px"
                                opacity="0.1"
                                color={avgProfitability >= 0 ? 'var(--parval-green)' : 'var(--parval-red)'}
                            >
                                <MdTrendingUp />
                            </Box>
                            
                            <Flex alignItems="center" gap={3} mb={2}>
                                <Flex
                                    w="48px"
                                    h="48px"
                                    borderRadius="lg"
                                    bg={avgProfitability >= 0 ? 'green.50' : 'red.50'}
                                    color={avgProfitability >= 0 ? 'var(--parval-green)' : 'var(--parval-red)'}
                                    alignItems="center"
                                    justifyContent="center"
                                    fontSize="2xl"
                                >
                                    <MdTrendingUp />
                                </Flex>
                                <Text 
                                    className="text-gray-600 dark:text-gray-400" 
                                    fontSize={{ base: "sm", sm: "md" }}
                                    fontWeight="medium"
                                >
                                    Rentabilidad Promedio
                                </Text>
                            </Flex>
                            
                            <Text 
                                className="text-2xl sm:text-3xl font-bold" 
                                color={avgProfitability >= 0 ? 'var(--parval-green)' : 'var(--parval-red)'}
                                ml="60px"
                            >
                                {avgProfitability >= 0 ? '+' : ''}{avgProfitability.toFixed(2)}%
                            </Text>
                        </Box>
                    </Box>

                    {/* Lista de inversiones */}
                    <VStack gap={{ base: 3, sm: 4 }} mb={4} align="stretch">
                        {investments.map((investment) => {
                            const initials = investment.asset
                                .split(' ')
                                .map(word => word[0])
                                .join('')
                                .substring(0, 2)
                                .toUpperCase();

                            return (
                                <Box
                                    key={investment.id}
                                    bg="white"
                                    borderRadius="lg"
                                    shadow="md"
                                    p={{ base: 3, sm: 4 }}
                                    position="relative"
                                    _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
                                    transition="all 0.2s"
                                >
                                    <Flex gap={{ base: 2, sm: 3 }} align="start">
                                        {/* Avatar */}
                                        <Flex
                                            w="48px"
                                            h="48px"
                                            borderRadius="full"
                                            bg="var(--parval-text)"
                                            color="white"
                                            fontWeight="bold"
                                            alignItems="center"
                                            justifyContent="center"
                                            fontSize="md"
                                            flexShrink={0}
                                        >
                                            {initials}
                                        </Flex>

                                        {/* Contenido */}
                                        <Box flex="1" minW="0" pr={{ base: "60px", sm: "70px" }}>
                                            <Heading
                                                as="h3"
                                                size={{ base: "sm", sm: "md" }}
                                                mb={1}
                                                overflow="hidden"
                                                textOverflow="ellipsis"
                                                whiteSpace="nowrap"
                                            >
                                                {investment.asset}
                                            </Heading>

                                            <Flex
                                                mt={{ base: 2, sm: 3 }}
                                                gap={{ base: 4, sm: 8 }}
                                                flexWrap="wrap"
                                            >
                                                <Box>
                                                    <Text
                                                        fontSize={{ base: "xs", sm: "sm" }}
                                                        color="gray.500"
                                                        mb={1}
                                                    >
                                                        Inversión Total
                                                    </Text>
                                                    <Text
                                                        fontSize={{ base: "md", sm: "lg" }}
                                                        fontWeight="bold"
                                                    >
                                                        ${investment.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </Text>
                                                </Box>

                                                <Box>
                                                    <Text
                                                        fontSize={{ base: "xs", sm: "sm" }}
                                                        color="gray.500"
                                                        mb={1}
                                                    >
                                                        Rentabilidad
                                                    </Text>
                                                    <Text
                                                        fontSize={{ base: "md", sm: "lg" }}
                                                        fontWeight="bold"
                                                        color={investment.profitability < 0 ? 'var(--parval-red)' : 'var(--parval-green)'}
                                                    >
                                                        {investment.profitability > 0 ? '+' : ''}{investment.profitability.toFixed(2)}%
                                                    </Text>
                                                </Box>
                                            </Flex>
                                        </Box>

                                        {/* Botón eliminar - positioned absolutely */}
                                        <Button
                                            position="absolute"
                                            top={{ base: 3, sm: 4 }}
                                            right={{ base: 3, sm: 4 }}
                                            size={{ base: "sm", sm: "md" }}
                                            onClick={() => handleDeleteInvestment(investment.id)}
                                            className="parval-red"
                                            variant="ghost"
                                            _hover={{ bg: "var(--palval-red)", color: "white" }}
                                            minW="auto"
                                        >
                                            <FaRegTrashCan color="white" />
                                        </Button>
                                    </Flex>
                                </Box>
                            );
                        })}
                    </VStack>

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
            </Flex>
        </Flex>
    );
}
