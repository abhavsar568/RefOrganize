import React from "react";
import "./ParseJson.css";

const ParseJson = ({ json }) => {
	console.log(json);
	if (json.creators) {
		json.creators.map((author) => {
			console.log(author);
			console.log(author.firstName + " " + author.lastName);
		});
	}
	return (
		<div className="citation_data">
			{json.title && (
				<p>
					<em>Title:</em> {json.title}
				</p>
			)}
			{json.creators && (
				<p>
					<em>Authors:</em> {json.creators.map((author) => author.firstName + " " + author.lastName + ", ")}
				</p>
			)}
			{json.date && (
				<p>
					<em>Published Date:</em> {json.date}
				</p>
			)}

			<p>
				<em>Type:</em> {json.itemType}
			</p>
			<p>
				<em>Tags:</em>
			</p>
			<p>
				<em>Version:</em> {json.verison}
			</p>
			<p>
				<em>Access Date:</em> {json.accessDate}
			</p>
			<p>
				<em>URL:</em> {json.url}
			</p>
		</div>
	);
};

export default ParseJson;
