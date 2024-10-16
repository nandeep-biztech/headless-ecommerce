"use client";
import React from "react";
import { useState, useEffect } from "react";

const TimeZones = () => {
	const [isClient, setIsClient] = useState(false);
	useEffect(() => {
		setIsClient(true);
	}, []);
	const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
	const formattedDate = new Date().toLocaleString("en-US", {
		timeZone: timezone,
		timeZoneName: "short",
	});
	return (
		<>
			<div>TimeZones = {isClient ? timezone : "Loading..."}</div>
			<div>Current Date = {isClient ? formattedDate : "Loading..."}</div>
		</>
	);
};

export default TimeZones;
