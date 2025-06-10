"use client";

import React from "react";
import dynamic from "next/dynamic";

const StaticBlock = dynamic(() => import("@/components/HomePage/StaticBlock"), {
  ssr: false,
});

interface Props {
  name: string;
}

const GenericComponent = ({ name }: Props) => {
  return <StaticBlock blockType={name} />;
};

export default GenericComponent;
