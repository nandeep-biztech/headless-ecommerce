"use client";

import React from "react";
import StaticBlock from "./StaticBlock";

interface Props {
  name: string;
}

const GenericComponent = ({ name }: Props) => {
  return <StaticBlock blockType={name} />;
};

export default GenericComponent;
