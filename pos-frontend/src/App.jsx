import { BrowserRouter as Router, Routes , Route } from "react-router-dom";
import {Home , Auth , Order , User } from "./pages/index"
import Header from "./components/shared/Header";


function App() {

  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/orders" element={<Order />} />
          <Route path="/users" element={<User />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
