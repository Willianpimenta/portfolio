import './App.css';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Sobre } from './components/Sobre';
import { Trajetoria } from './components/Trajetoria';
import { Stack } from './components/Stack';
import { Projetos } from './components/Projetos';
import { AlemDoCodigo } from './components/AlemDoCodigo';
import { Contato } from './components/Contato';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <Trajetoria />
        <Stack />
        <Projetos />
        <AlemDoCodigo />
        <Contato />
      </main>
      <Footer />
    </>
  );
}

export default App;
