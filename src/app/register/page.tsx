"use client"

import Image from "next/image"
import style from "./registerPage.module.scss"
import Loading from "@/components/Loading"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Resgister(){
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");

    return(
        <div className={style.register}>
            <form className={style.register__content} onSubmit={() => router.push('/dashboard')}>
                <div className={style.register__content_logo}>
                    <Image src="/assets/icons/island_white.png" alt="Globe" width={32} height={32} />
                    <h2>Island</h2>
                </div>

                <input
                    className={style.register__content_input}
                    type="email"
                    placeholder="Digite seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className={style.login__content_input}
                    type="password"
                    placeholder="Digite sua senha"
                    
                />

                {/* {error && <p className={style.login__content_textError}>{error}</p>} */}
                {loading && <Loading />}

                <button type="submit" className={style.login__content_button}>
                    <Image src="/assets/icons/login.svg" alt="Login" width={20} height={20} />
                    <p>Resgistrar</p>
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
    )
}