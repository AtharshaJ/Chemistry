
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Header from "./components/header";
import Home from "./components/home";
import About from "./components/about";
import TeachingApproach from "./components/TeachingApproach";
import Classes from "./components/classes";
import Contact from "./components/contact";
import Enrollment from "./components/Enrollment";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [showEnrollment, setShowEnrollment] = useState(false);

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 30
    },
    animate: {
      opacity: 1,
      y: 0
    },
    exit: {
      opacity: 0,
      y: -20
    }
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {showEnrollment ? (
          <motion.div
            key="enrollment"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Enrollment
              onBack={() => setShowEnrollment(false)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Header
              onEnroll={() => setShowEnrollment(true)}
            />

            <div className="page-background">
              <main className="page-content">
                <Home />
                <About />
                <TeachingApproach />

                <Classes
                  onEnroll={() => setShowEnrollment(true)}
                />

                <Contact />
                <Footer onEnroll={() => setShowEnrollment(true)} />
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
