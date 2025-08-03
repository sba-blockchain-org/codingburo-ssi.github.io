import React from "react";
import { IssuerForm } from "../components/issuer/IssuerForm";

const issuer = () => {
  return (
    <div className="flex flex-col gap-5 w-full items-start h-full">
      <div className="headings">Add Digital Identity Issuer</div>
      <IssuerForm/>
    </div>
  );
};

export default issuer;
