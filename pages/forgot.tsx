import { Box, Button, Flex, Input, Text } from "@chakra-ui/react"
import { MdEmail } from "react-icons/md"

import Link from "next/link"
import { useState } from "react"
import Swal from "sweetalert2"

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  return (
    <Flex height="100vh" backgroundImage="url('/images/pattern.jpg')" backgroundSize="repeat" backgroundBlendMode="multiply" backdropOpacity={0.5} backgroundPosition="center" justifyContent="center" alignItems="center" alignContent="center" verticalAlign="center" className="min-h-screen flex items-center justify-center px-4">
      <Box w="full" maxW="md" p={8} rounded="lg" boxShadow="lg" bg="white" _dark={{ bg: "gray.800" }}>
        <Box as="form" onSubmit={(e) => { e.preventDefault() }}>
          <Box mb={6} textAlign="center" justifyContent="center" alignItems="center">
            <Flex justifyContent="center" mb={4}>
              <Flex
                w="64px"
                h="64px"
                borderRadius="full"
                bg="blue.50"
                color="blue.500"
                alignItems="center"
                justifyContent="center"
                fontSize="3xl"
              >
                <MdEmail />
              </Flex>
            </Flex>
            <Box as="h1" fontSize="2xl" fontWeight="bold" mb={2}>¿Olvidaste tu contraseña?</Box>
            <Text fontSize="sm" color="gray.600" _dark={{ color: "gray.300" }} px={4}>
              No te preocupes, ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña.
            </Text>
          </Box>

          {!isSubmitted ? (
            <Box mb={6}>
              <Text className="text-sm font-bold" fontWeight="bold" mb={2}>Correo Electrónico</Text>
              <Input 
                id="email" 
                type="email" 
                placeholder="tu@ejemplo.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                size="lg"
                required
              />
            </Box>
          ) : (
            <Box mb={6} p={4} bg="green.50" borderRadius="md" border="1px solid" borderColor="green.200">
              <Text fontSize="sm" color="green.700" textAlign="center">
                ✓ Se han enviado las instrucciones a <strong>{email}</strong>. Revisa tu bandeja de entrada.
              </Text>
            </Box>
          )}

          {!isSubmitted ? (
            <Button 
              type="submit" 
              size="lg" 
              onClick={(e) => { 
                e.preventDefault()
                if (!email) {
                  Swal.fire({
                    icon: "warning",
                    title: "Campo requerido",
                    text: "Por favor ingresa tu correo electrónico",
                    confirmButtonColor: "#3085d6"
                  })
                  return
                }
                setIsSubmitted(true)
                Swal.fire({
                  icon: "success",
                  title: "¡Correo enviado!",
                  text: "Revisa tu bandeja de entrada para restablecer tu contraseña",
                  confirmButtonColor: "#3085d6"
                })
              }} 
              className="w-full parval-yellow"
              mb={4}
            >
              Enviar Instrucciones
            </Button>
          ) : (
            <Button 
              size="lg" 
              onClick={() => setIsSubmitted(false)} 
              className="w-full parval-yellow"
              mb={4}
            >
              Enviar de Nuevo
            </Button>
          )}

          <Flex justifyContent="center" alignItems="center" textAlign="center" gap={1}>
            <Text fontSize="sm" color="gray.600">¿Ya tienes cuenta?</Text>
            <Link href="/" className="text-sm font-semibold" style={{ color: "var(--parval-yellow)" }}>
              Iniciar Sesión
            </Link>
          </Flex>
        </Box>
      </Box>
    </Flex>
  )
}

export default ForgotPassword;