import { useEffect, useState } from "react"
import styles from './ReposList.module.css'

const ReposList = ({nomeDeUsuario}) => {
    const [repos, setRepos] = useState([])
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
                    setCarregando(true)
        fetch(`https://api.github.com/users/${nomeDeUsuario}/repos`)
            .then(res => res.json())
            .then(resJson => {
                setTimeout(() => {
                    setRepos(resJson)
                    setCarregando(false)
                }, 3000)

            })

    }, [nomeDeUsuario])
    return (
        <div className="container">
            {carregando? (
                <h1>Carregando...</h1>
            ):(
            <ul className={styles.list}>

                <h2><mark>Repositórios</mark></h2>

                {repos.map(({ id, name, language, html_url }) => (

                    <li className={styles.listItem} key={id}>

                        <div className={styles.listName}>
                            <b>Nome: </b> {name}
                            </div>

                        <div className={styles.listLanguage}>
                                <b>Language: </b> {language}
                                </div>
                            
                            
                            <a className={styles.listLink} target="_blank" href={html_url}>Visitar no site</a>



                    </li>

                ))}

            </ul>)}

            </div>
    )
}

export default ReposList