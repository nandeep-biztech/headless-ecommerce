"use client";
import React, { useState, useEffect } from "react";
import { createApiClient } from "px-api_call_package";

const CheckingAPIData = () => {
	const [data, setData] = useState(null);
	const [error, setError] = useState(null);
	useEffect(() => {
		const client = createApiClient(
			"eyJraWQiOiIxIiwiYWxnIjoiSFMyNTYifQ.eyJ1aWQiOjc0LCJ1dHlwaWQiOjIsImlhdCI6MTcyOTIzMTM3NywiZXhwIjoxNzI5MjM0OTc3fQ.-lKMmHmmb2Mgx4fPJTUZJxAR6mUddomp0gmVUmfwhbU",
			"https://coreproduct.brushyourideas.com/rest/V1"
		);

		client
			.request("getProducts")
			.query({ "searchCriteria[pageSize]": 2 })
			.execute()
			.then((response) => {
				console.log(response);
				setData(response);
			})
			.catch((error) => {
				console.log(error);
				const errorMessage = error.message;
				setError(errorMessage);
			});
	}, []);

	return (
		<>
			<div>CheckingAPIData</div>
			{error && <div style={{ color: "red" }}>{error}</div>}
			{data ? (
				<pre>{JSON.stringify(data, null, 2)}</pre>
			) : (
				<div>Loading...</div>
			)}
		</>
	);
};

export default CheckingAPIData;
