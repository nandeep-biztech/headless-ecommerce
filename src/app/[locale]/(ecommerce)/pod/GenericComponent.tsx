import React from "react";

interface Props {
  name: string;
}

const GenericComponent = ({ name }: Props) => {
  return <div>{name} GenericComponent</div>;
};

export default GenericComponent;
