import React, { useEffect, useState } from "react";
import "./SavedCitations.css";

const SavedCitations = () => {
	const [savedData, setSavedData] = useState([]);
	const x = ["apples", "pears", "kiwis"];

	useEffect(() => {
		const saved = JSON.parse(localStorage.getItem("data"));
		console.log(saved);
		if (saved) setSavedData(saved);
	}, []);
	console.log(savedData);
	savedData.map((item, index) => {
		console.log(item.notes.join("\n"));
	});
	return (
		<div className="container">
			{savedData &&
				savedData.map((item, index) => (
					<div className="card" key={index}>
						<div className="card-body">
							<pre>{JSON.stringify(item.source, null, 2)}</pre>
						</div>
						<div className="card-footer">
							<pre>{item.notes.join("\n")}</pre>
						</div>
					</div>
				))}
		</div>
	);
};

export default SavedCitations;
