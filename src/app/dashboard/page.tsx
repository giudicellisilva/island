
import Image from "next/image";
import style from "./dashboard.module.scss";

export default function Dashboard(){
    return(
        <section className={style.section}>
            <div className={style.champions}>

            </div>
            <div>
                <button>
                    <span>Continuar || Prosseguir</span>
                    {/* <Image src={} /> */}
                </button>
            </div>
        </section>
    )
}