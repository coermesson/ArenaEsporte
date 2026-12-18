import { Outlet } from 'react-router-dom';

import Footer from './components/Footer/Footer';
import Header from './components/header/Header';

import './App.css';

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default App;