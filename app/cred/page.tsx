import React from 'react'
import CredForm from '../components/cred/CredForm'
import HolderTable from '../components/holder/HolderTable';
import Web3Component from "../components/web3/Web3";

const cred = () => {
  
  return (
    <div className='flex flex-col gap-5 w-full items-start h-full'>
      <div className='headings'>Generate Verified Credential</div>
      <div className='flex flex-row w-full gap-5'>
        <CredForm />
        <div className='flex flex-col gap-2 w-1/2'>
          <HolderTable />
          <Web3Component />
        </div>
      </div>
    </div>
  );
}

export default cred