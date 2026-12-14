import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import {ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { createStandaloneToast } from "@chakra-ui/toast";
import './index.css';

const { ToastContainer } = createStandaloneToast()
createRoot(document.getElementById('root'))
    .render(
        <StrictMode>
            <ChakraProvider value={defaultSystem}>
                <App/>
                <ToastContainer/>
            </ChakraProvider>
        </StrictMode>
    )
