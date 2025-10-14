import { Box, Button, Flex, Image, Input, Stack, Text } from "@chakra-ui/react"
import { FiEye, FiEyeOff } from "react-icons/fi"

import Link from "next/link"
import { useState } from "react"

const Home = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Flex height="100vh" backgroundImage="url('/images/pattern.jpg')" backgroundSize="repeat" backgroundBlendMode="multiply" backdropOpacity={0.5} backgroundPosition="center" justifyContent="center" alignItems="center" alignContent="center" verticalAlign="center" className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <Box w="full" maxW="md" p={8} rounded="lg" boxShadow="lg" bg="white" _dark={{ bg: "gray.800" }}>
        <Box as="form" onSubmit={(e) => { e.preventDefault() }}>
          <Box mb={6} textAlign="center" justifyContent="center" alignItems="center">
            <Box as="h1" fontSize="2xl" fontWeight="bold">Iniciar Sesión</Box>
            <Image src="images/logo.svg" alt="Logo" width={190} height={150} mx="auto" display="block" />
            <Text fontSize="sm" color="gray.600" _dark={{ color: "gray.300" }}>Inicia sesión para continuar</Text>
          </Box>

          <Stack gap={4}>
            <Box className="grid grid-cols-2 gap-4">
              <Box marginBottom={2}>
                <Text className="text-sm text-gray-700 dark:text-gray-200 font-bold" fontWeight="bold">Correo Electrónico</Text>
                <Box className="relative mt-1">
                  <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" />
                </Box>
              </Box>

              <Box>
                <Text className="text-sm text-gray-700 dark:text-gray-200 font-bold" fontWeight="bold">Contraseña</Text>
                <Flex className="relative mt-1">
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10 pr-10" />
                  <Button height="40px" type="button" onClick={() => setShowPassword((s) => !s)} className="absolute inset-y-0 right-0 flex items-center px-3" variant="ghost" size="sm" aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </Button>
                </Flex>
              </Box>
            </Box>

            <Flex justifyContent="center" justify="center" alignItems="center" textAlign="center" flexDirection="column" >
              <Link href="#" className="text-sm parval-yellow" style={{ display: 'flex', justifyContent: 'center' }}>
                ¿Olvidaste tu contraseña?
              </Link>
            </Flex>

            <Button type="submit" size="md" className="w-full parval-yellow">Iniciar Sessión</Button>
          </Stack>
        </Box>
      </Box>
    </Flex>
  )
}

export default Home;