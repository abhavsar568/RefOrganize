import React, { use, useEffect, useState } from "react";
import ParseJson from './ParseJson'
import "./Citation.css";
import axios, { all } from "axios";

const Citation = () => {
	const [url, setUrl] = useState(""); //variable to hold url user inputs
	const [citationData, setCitationData] = useState({}); //var for the citation data checker on the url user inputted
	const [userNotes, setUserNotes] = useState(""); //to hold the data the user adds to the notes textarea
	const [allUserNotes, setAllUserNotes] = useState([]); //array to hold each note the user adds
	const [userSaveData, setUserSaveData] = useState([]);
	const [error, setErrors] = useState("");

	const handleCitationData = async () => {
		try {
			const encodedURL = encodeURIComponent(url);
			const response = await axios.get(`https://en.wikipedia.org/api/rest_v1/data/citation/zotero/${encodedURL}`);
			setCitationData(response.data[0]);
		} catch (error) {
			setErrors(error.message);
		}
	};

	const handleURL = (e) => {
		setUrl(e.target.value);
	};

	const handleNotes = (e) => {
		setUserNotes(e.target.value);
	};

	const handleAddNotes = () => {
		setAllUserNotes([...allUserNotes, userNotes]);
	};

	const handleReset = () => {
		setUrl("");
		setCitationData({});
		setUserNotes("");
		setAllUserNotes([]);
		setErrors("");
	};

	const handleSaveData = () => {
		setUserSaveData((prev) => {
			return [...prev, { source: citationData, notes: allUserNotes }];
		});
	};

	const handleViewSavedData = () => {
		console.log(JSON.parse(localStorage.getItem("data")));
	};

	useEffect(() => {
		localStorage.setItem("data", JSON.stringify(userSaveData));
	}, [userSaveData]);

	return (
		<>
			<section className="citation">
				<div className="input_data">
					Enter the url of the reference to gather all citation data!
					<div>
						<input
							id="url"
							className="form_text_input"
							size="40"
							type="text"
							onChange={handleURL}
							value={url}
							placeholder="Enter URL here"
						></input>
					</div>
					<div>
						<button className="btns" onClick={handleCitationData}>
							View Citation Data!
						</button>
						<button className="btns" onClick={handleReset}>
							Reset
						</button>
					</div>
					<div>
						<div className="user_data_notes">
							<label>Notes:</label>
							<textarea id="user_notes" value={userNotes} onChange={handleNotes} readOnly={false}></textarea>
						</div>
						<button className="btns" onClick={handleAddNotes}>
							Add Notes
						</button>
					</div>
				</div>
				<div className="display_data">
					<div>
						{error && <em className="form_error">{error}</em>}
						{citationData && (
							<ParseJson json={citationData}></ParseJson>
							// <textarea className="citation_data" value={JSON.stringify(citationData, null, 2)} readOnly={true}></textarea>
						)}
					</div>
					<button className="btns" onClick={handleSaveData}>
						Save
					</button>
					<button className="btns" onClick={handleViewSavedData}>
						View saved data
					</button>
				</div>
			</section>
		</>
	);
};

export default Citation;
