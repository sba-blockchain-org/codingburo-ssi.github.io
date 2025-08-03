import React from 'react'

export default async function Web3Component() {
  const data = await fetch("http://localhost:9181/web3");
  const holders = await data.json();
  return <div>Current Block Number {holders}</div>;
}

