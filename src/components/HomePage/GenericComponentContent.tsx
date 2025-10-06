"use client";

import React from "react";
import StaticBlock from "./StaticBlock";

interface Props {
  name: string;
}

const GenericComponentContent = ({ name }: Props) => {
  return <StaticBlock blockType={name} />;
};

export default GenericComponentContent;
