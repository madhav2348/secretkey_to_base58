const web3 = require('@solana/web3.js');
const bs58 = require('bs58');

const secretKey = bs58.default.decode(process.argv[2]); // pass the base58 key as first arg
console.log(JSON.stringify([...web3.Keypair.fromSecretKey(secretKey).secretKey]));
