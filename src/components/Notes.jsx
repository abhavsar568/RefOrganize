import React, { useEffect, useState } from "react";
import "./Notes.css";

const Notes = () => {
	const [savedData, setSavedData] = useState([]);
	const x = ["apples", "pears", "kiwis"];

	useEffect(() => {
		const saved = JSON.parse(localStorage.getItem("data"));
		console.log(saved);
		if (saved) setSavedData(saved);
	}, []);
	console.log(savedData);
	savedData.map((item, index) => console.log(item.notes));
	return (
		<div className="container">
			{savedData &&
				savedData.map((item, index) => (
					<div className="card" key={index}>
						<div className="card-body">
							<pre>{JSON.stringify(item.source, null, 2)}</pre>
						</div>
						<div className="card-footer">{item.notes}</div>
					</div>
				))}
		</div>
	);
};

export default Notes;
