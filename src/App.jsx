import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import UserList from './components/UserList/UserList';
import UserDetails from './components/UserDetails/UserDetails';
import AddUser from './components/AddUser/AddUser';

const pageVariants = {
  initial: { opacity: 0, x: -20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: 20 }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.4
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route 
                path="/" 
                element={
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <UserList />
                  </motion.div>
                } 
              />
              <Route 
                path="/user/:id" 
                element={
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <UserDetails />
                  </motion.div>
                } 
              />
              <Route 
                path="/add-user" 
                element={
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <AddUser />
                  </motion.div>
                } 
              />
            </Routes>
          </AnimatePresence>
        </div>
      </Router>
    </Provider>
  );
}

export default App;