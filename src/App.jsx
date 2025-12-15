import { useState } from "react";
import Perfil from "./components/Perfil";
// import Formulario from "./components/Formulario";
import ReposList from "./components/ReposList";


function App() {

  const [nomeAtual, setNome] = useState('');

  const renderNome = (event) => {
    setNome(event.target.value)
  }
  
  return (
    <>
      <input onBlur={renderNome} />

      {nomeAtual.length > 4 && (
        <>
          <Perfil nomeDeUsuario={nomeAtual} />
          <ReposList nomeDeUsuario={nomeAtual} /></>
      )}

    </>
  )
}

export default App
