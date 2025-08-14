import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import { Toaster } from "react-hot-toast";



function App() {
  return (
    <div className="App">
      <Router>
        <Toaster/>
       <Routes>
        <Route path="/" element={ <Signup/> } />
        <Route path="/login" element={ <Login/> } />
       </Routes>
      </Router>
    </div>
  )
}

export default App