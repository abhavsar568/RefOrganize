import "./App.css";
import Citation from "./components/Citation";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import SavedCitations from "./components/SavedCitations";

const App = () => {
	return (
		<div className="app">
			<Navbar></Navbar>
			<main>
				<Routes>
					<Route path="/" element={<Citation></Citation>}></Route>
					<Route path="saved" element={<SavedCitations></SavedCitations>}></Route>
				</Routes>
			</main>
			
		</div>

	);
};

export default App;
