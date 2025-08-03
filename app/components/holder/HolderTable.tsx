import React from 'react'

export interface Cred {
  id: number;
  credName: string;
  
}

export interface Holder {
  holderId: number;
  name: string;
  email: string;
  credentials: Cred[];
}

export default async function HolderTable() {
  // const data = await fetch('http://localhost:9181/holder')
  // const holders = await data.json()


  return (
    <h3>List of Credential Holders</h3>
    // <ul>
    //   {holders.map((holder: Holder) => (
    //     <li key={holder.holderId}>
    //       {holder.name} has {holder?.credentials?.length} credentials
    //     </li>
    //   ))}
    // </ul>
  );
}

