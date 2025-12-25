import { useState } from "react";
import "./App.css";
import { Header, Footer, Form } from "./components";
import { Allroutes } from "./routes/Allroutes";
import CareerSection from './components/CareerSection';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [language, setLanguage] = useState("en"); 

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);
  const toggleForm = () => setIsFormOpen(prev => !prev);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <div>
      <Header
        openForm={openForm}
        language={language}
        toggleLanguage={toggleLanguage}
      />
      <Allroutes language={language} />
      <Footer 
        openForm={openForm}
        language={language}  
        toggleLanguage={toggleLanguage} 
      />
      <Form
        isFormOpen={isFormOpen}
        openForm={openForm}
        closeForm={closeForm}
        toggleForm={toggleForm}
        setIsFormOpen={setIsFormOpen}
        language={language}
        toggleLanguage={toggleLanguage}
      />
     
     
    </div>
  );
}

export default App; 