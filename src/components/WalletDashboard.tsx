"use client";
import {useEffect,useState} from "react";
declare global{interface Window{ethereum?:any}}
export default function WalletDashboard(){
 const [account,setAccount]=useState(""); const [chain,setChain]=useState(""); const [balance,setBalance]=useState("");
 async function refresh(a:string){const eth=window.ethereum; if(!eth)return; setChain(await eth.request({method:"eth_chainId"})); const wei=await eth.request({method:"eth_getBalance",params:[a,"latest"]}); setBalance((parseInt(wei,16)/1e18).toFixed(6)+" ETH");}
 async function connect(){if(!window.ethereum){alert("Install MetaMask");return;} const [a]=await window.ethereum.request({method:"eth_requestAccounts"}); setAccount(a); refresh(a);}
 async function mainnet(){await window.ethereum?.request({method:"wallet_switchEthereumChain",params:[{chainId:"0x1"}]}); if(account)refresh(account);}
 useEffect(()=>{window.ethereum?.request({method:"eth_accounts"}).then(([a]:string[])=>{if(a){setAccount(a);refresh(a);}})},[]);
 return <main style={{maxWidth:720,margin:"40px auto",padding:24}}>
  <h1>AB Phronaoma Wallet</h1><p>MetaMask · Ethereum Mainnet</p>
  {!account?<button onClick={connect}>Connect MetaMask</button>:<><p>{account}</p><p>Chain: {chain==="0x1"?"Ethereum Mainnet":chain}</p><p>Balance: {balance}</p>{chain!=="0x1"&&<button onClick={mainnet}>Switch to Mainnet</button>}</>}
  <p style={{opacity:.7}}>Read-only dashboard. No transactions are sent.</p></main>;
}
