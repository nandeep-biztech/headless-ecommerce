"use client";
import React from "react";
import PropositionBlock from "./PropositionBlock";
import GenericComponent from "./GenericComponent";
import RenderHtml from "@/components/RenderHtml";

const PODView = () => {
  const template = `<div>
  <p class="text-red-500">Hello Dynamic content start</p>
  {{PropositionBlock}}
  {{PropositionBlock2}}
  {{PropositionBlock3}}
  {{PropositionBlock4}}
   </div>
`;

  const knownComponents: Record<string, JSX.Element> = {
    PropositionBlock: <PropositionBlock />,
  };

  const regex = /{{\s*(\w+)\s*}}/g;
  const componentKeys: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(template)) !== null) {
    componentKeys.push(match[1]);
  }

  const components: Record<string, JSX.Element | string> = {};

  for (const key of componentKeys) {
    if (knownComponents[key]) {
      components[key] = knownComponents[key];
    } else {
      components[key] = <GenericComponent name={key} />;
    }
  }

  console.log(components);

  return (
    <RenderHtml htmlContent={template} components={components} />
  );
};

export default PODView;
