import { Keypair, SystemProgram, Transaction } from "@solana/web3.js";
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { TOKEN_2022_PROGRAM_ID, getMintLen, createInitializeMetadataPointerInstruction, createInitializeMintInstruction, TYPE_SIZE, LENGTH_SIZE, ExtensionType, MINT_SIZE, createInitializeMint2Instruction } from "@solana/spl-token"
import { createInitializeInstruction, pack } from '@solana/spl-token-metadata';

export function TokenLaunchpad() {

    const wallet = useWallet();
    const {connection} = useConnection();

    const createToken = async() => {
         const name  = document.getElementById("name").value
         const symbol = document.getElementById("symbol").value
         const imageUrl = document.getElementById("imageUrl").value
         const initialSupply = document.getElementById("initialSupply").value

            // createMint();
         const lamports = await connection.getMinimumBalanceForRentExemption(MINT_SIZE);
         const keypair = Keypair.generate();

         const transaction = new Transaction().add(
            SystemProgram.createAccount({
                fromPubkey: wallet.publicKey,
                newAccountPubkey: keypair.publicKey,
                space: MINT_SIZE,
                lamports,
                programId: TOKEN_2022_PROGRAM_ID,
            }),
            createInitializeMint2Instruction(keypair.publicKey, 9, wallet.publicKey, wallet.publicKey, TOKEN_2022_PROGRAM_ID)
        );

        const recenthash = await connection.getLatestBlockhash();
        transaction.recentBlockhash = recenthash.blockhash; 
        transaction.feePayer = wallet.publicKey;

        transaction.partialSign(keypair);
        let response = await wallet.sendTransaction(transaction,connection);
        console.log(response);
    } 

   
    return  <div style={{
        height: '100vh',
        display: 'flex',    
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column' 
    }}>
        <h1>Solana Token Launchpad</h1>
        <input  id="name" className='inputText' type='text' placeholder='Name'></input> <br />
        <input  id="symbol" className='inputText' type='text' placeholder='Symbol'></input> <br />
        <input  id="imageUrl" className='inputText' type='text' placeholder='Image URL'></input> <br />
        <input  id="initialSupply" className='inputText' type='text' placeholder='Initial Supply'></input> <br />
        <button onClick={createToken} className='btn'>Create a token</button>
    </div>
}