
import { useState } from "react";

import Header from "./components/header";
import Home from "./components/home";
import About from "./components/about";
import TeachingApproach from "./components/TeachingApproach";
import Classes from "./components/classes";
import Contact from "./components/contact";
import Enrollment from "./components/Enrollment";

import "./App.css";

function App() {
  const [showEnrollment, setShowEnrollment] = useState(false);

  return (
    <div className="app-container">
      {showEnrollment ? (
        <Enrollment />
      ) : (
        <>
          <Header />

          <div className="page-background">
            <main className="page-content">
              <Home />
              <About />
              <TeachingApproach />

              <Classes
                onEnroll={() => setShowEnrollment(true)}
              />

              <Contact />
            </main>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
