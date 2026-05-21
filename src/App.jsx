import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./Home";
import ValidateEmail from "./validateEmail";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/validate-email" element={<ValidateEmail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
