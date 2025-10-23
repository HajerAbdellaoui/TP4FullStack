import React from 'react';
import Time from './components/exercice1/ex1';
import { ThemeProvider, ThemeToggle } from './components/exercice2/ex2';
import UserList from './components/exercice3/ex3';
import { UserProvider } from './components/Projet/UserContext';
import UserProfile from './components/Projet/UserProfile';
import Notifications from './components/Projet/Notifications';
import NotificationCounter from './components/Projet/NotificationCounter';
import './App.css';

function App() {
  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>TP4 FullStack - Hooks React</h1>
      
      <section style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
        <h2>Exercice 1 - Horloge avec useEffect</h2>
        <Time />
      </section>

      <section style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
        <h2>Exercice 2 - Gestion de thème avec useContext</h2>
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
      </section>

      <section style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
        <h2>Exercice 3 - Appel API avec useEffect</h2>
        <UserList />
      </section>

      <section style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
        <h2>Exercice 4 - Application complète avec tous les Hooks</h2>
        <UserProvider>
          <UserProfile />
          <Notifications />
          <NotificationCounter />
        </UserProvider>
      </section>
    </div>
  );
}

export default App;