import './App.css'
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { VehicleMakes } from './pages/VehicleMakes'
import { VehicleModels } from './pages/VehicleModels';

function App() {
  return (
    <>
			<Router>
				<Routes>
        			<Route path="" element={<Navigate to="/makes" replace />} />
					<Route path="/makes" element={<VehicleMakes />}/>
					<Route path="/models" element={<VehicleModels />}/>
				</Routes>
			</Router>
    </>
  )
}

export default App
