import Web3 from "web3";
import EventTicket from "../contracts/EventTicket.json";

export async function initWeb3() {
  if (!window.ethereum) throw new Error('MetaMask not found');
  const web3 = new Web3(window.ethereum);
  await window.ethereum.request({ method: 'eth_requestAccounts' });
  const accounts = await web3.eth.getAccounts();
  const networkId = await web3.eth.net.getId();
  const deployed = EventTicket.networks && EventTicket.networks[networkId];
  if (!deployed) throw new Error('Contract not deployed to detected network. Check networks in EventTicket.json');
  const contract = new web3.eth.Contract(EventTicket.abi, deployed.address);
  return { web3, accounts, contract };
}