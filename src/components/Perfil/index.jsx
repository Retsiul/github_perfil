import styles from "./Perfil.module.css"
const Perfil = ({nomeDeUsuario})=>{


    return (
        <header className={styles.header}>
            <img className={styles.avatar} src={`https://github.com/${nomeDeUsuario}.png`}/>
            <h1 className={styles.name} >{nomeDeUsuario}</h1>
           
        </header>
    )
}

export default Perfil