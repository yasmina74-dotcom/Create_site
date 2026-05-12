import { BrowserRouter, Routes, Route } from "react-router-dom";
import Events from "./pages/Events";
import Events2 from "./pages/Events2";
import Events3 from "./pages/Events3";
import Events4 from "./pages/Events4";
import Events5 from "./pages/Events5";
import Events6 from "./pages/Events6";
import Events7 from "./pages/Events7";
import Events8 from "./pages/Events8";
import Events9 from "./pages/Events9";
import Events10 from "./pages/Events10";






function App() {
  return (
    <>
      <BrowserRouter>
      
      
      <Routes>
        <Route path="/" element={<Events/>}/>
        <Route path="/events2" element={<Events2/>}/>
        <Route path="/events3" element={<Events3/>}/>
        <Route path="/events4" element={<Events4/>}/>
        <Route path="/events5" element={<Events5/>}/>
        <Route path="/events6" element={<Events6/>}/>
        <Route path="/events7" element={<Events7/>}/>
        <Route path="/events8" element={<Events8/>}/>
        <Route path="/events9" element={<Events9/>}/>
        <Route path="/events10" element={<Events10/>}/>
        

      </Routes>
     
      </BrowserRouter>
      
      
    </>
  );
}

export default App;




