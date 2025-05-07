'use client';

import React from "react";
import dynamic from "next/dynamic";
import { StaticBlockType } from "@/actions/widget";

const StaticBlock = dynamic(() => import("../blocks/StaticBlock"), {
  ssr: false
});

interface Props {
  name: StaticBlockType;
}

const GenericComponent = ({ name }: Props) => {
  return <StaticBlock blockType={name}/>;
};

export default GenericComponent;
