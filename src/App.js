import './App.scss';
import { BrowserRouter } from 'react-router';
import Home from "./pages/Home/Home";
function App() {
  return (
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
}

export default App;
