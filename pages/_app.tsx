import "../styles/globals.css"

import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react"

import type { AppProps } from "next/app"

const system = createSystem(defaultConfig)

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      <Component {...pageProps} />
    </ChakraProvider>
  )
}