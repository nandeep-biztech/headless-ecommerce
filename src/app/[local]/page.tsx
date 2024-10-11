import React from "react";

interface Props {
	params: { local: string };
}

const LocalCheckingPage = ({ params: { local } }: Props) => {
	return <div>Current Local is {local}.</div>;
};

export default LocalCheckingPage;
