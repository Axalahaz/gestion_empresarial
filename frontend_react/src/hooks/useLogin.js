import { useState } from "react";
import { tokenLogin } from '../api/TokenApi.js';

export function useLogin() {
    const [credentials, setCredentials] = useState({username:'', password:''});

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const jws = await tokenLogin(credentials);
            return jws;
        } catch (error) {
        console.error(`Error autenticacion:`, error);
        };
    };

    return { credentials, setCredentials, handleLogin};
}
