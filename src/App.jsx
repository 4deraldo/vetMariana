import { useState } from 'react';
import './App.css';
import logo from './Imagens/novoLogo.png';
import Contacts from './Components/Contacts';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div id='container'>
        <div className='container'>
          <img src={logo} alt='logo' />
          <h1>Dra. Mariana Carolina</h1>
          <h2>Veterinária | Cuidados | Bem-estar animal</h2>
          <Contacts />
          <footer>
            <small>
              <p>
                Site criado por:{' '}
                <a href='https://github.com/4deraldo'>4deraldo </a>
              </p>
              <p> | </p>
              <p>
                Background image by:
                <a
                  href='https://www.freepik.com'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Freepik
                </a>
              </p>
            </small>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
