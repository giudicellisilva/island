"use client"

import { useState } from "react";
import style from "./loginPage.module.scss";
import { postLogin } from "@/api/login/postLogin";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Loading from "@/components/Loading";

export default function Login(){
    const router = useRouter();
    
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const getEnter = (e: any) =>{
        if(e.key === "Enter"){
            
        }
    }

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        if (!login.trim() || !password.trim()) {
            setError("Por favor, preencha todos os campos.");
            return;
        }

        setError("");
        try {
            setLoading(true);
            const res = await postLogin(login, password);

            localStorage.setItem(process.env.NEXT_PUBLIC_USER_TOKEN!, res.data.access);
            localStorage.setItem(process.env.NEXT_PUBLIC_USER_TOKEN_REFRESH!, res.data.refresh);

            router.push('/dashboard');
        } 
        catch (error) {
            setError("E-mail ou senha incorretos.")
            console.error('Erro no login:', error);
        } 
        finally {
            setLoading(false);
        }
    }

    const handlePush = (href: string) =>{
        router.push(href);
        
    }
    

    return (
        <div className={style.login}>
            <form className={style.login__content} onSubmit={(e) => handleLogin(e)}>
                <div className={style.login__content_logo}>
                    <Image src="/assets/icons/island_white.png" alt="Globe" width={32} height={32} />
                    <h2>Island</h2>
                </div>

                <input
                    className={style.login__content_input}
                    type="text"
                    placeholder="Digite seu username"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                />

                <input
                    className={style.login__content_input}
                    type="password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className={style.login__content_textError}>{error}</p>}
                {loading && <Loading />}

                <button type="submit" className={style.login__content_button}>
                    <Image src="/assets/icons/login.svg" alt="Login" width={20} height={20} />
                    <p>Login</p>
                </button>

                <div className={style.login__content_resgister}>
                    <span>Não tem uma conta?</span>
                    <button onClick={() => router.push("/register")}>Resgistre agora</button>
                </div>

                <hr />

                <button type="button" className={style.login__content_button}>
                    <Image src="/assets/icons/Google.svg" alt="Ou faça login com Google" width={20} height={20} />
                    <p>Login Google</p>
                </button>
            </form>
        </div>
    );
}