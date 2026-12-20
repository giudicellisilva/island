import BackgroundDropdown from "../BackgroundDropdown";
import style from "./loading.module.scss";

const Loading = () =>{

    return(
        <BackgroundDropdown>
            <div className={style.loading}>
                <p className={style.loading__text}>Carregando...</p>
                <span className={style.loading__span}></span>
            </div>
        </BackgroundDropdown>
    )
}

export default Loading;