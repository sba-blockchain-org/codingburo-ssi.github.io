import React from "react";
import { HolderForm } from "../components/holder/HolderForm";
import HolderTable from "../components/holder/HolderTable";

const holder = () => {
  return (
    <div className='flex flex-col gap-5 w-full items-start h-full'>
      <div className='headings'>
        Add Credential Holder
      </div>
      <HolderForm />
      <HolderTable/>
    </div>
  );
};

export default holder;
