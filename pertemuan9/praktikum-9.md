# INTEGRASI FRONT END DAN WEB3 #

## Langkah Praktikum ##

1. Cek Instalasi Node dan Npm (node -v, npm -v)
2. Jika belum tersedia instal via https://nodejs.org/id/download
3. Bukti Node js dan NPM

<img src="Screenshot 2026-10-26 134611.png" width=50% />

4. membuat dApps

<img src="image-3.png" width=30% />

5. cd ptmn9/dApps
6. npm init -y
7. install framwork hardhat
npm install --save-dev hardhat

8. Menjalankan Hardhat ( npx hardhat --init )

9. Unduh dan tempatkan file smart contract (CertiChain.sol) yang sudah dibuat di Remix ke dalam folder contracts

<img src="image.png" width=50% />

10. Compile smart contract dengan perintah npx hardhat compile

<img src="image-1.png"  width=50% />

11. Menjalankan Node untuk mendapatkan aktor dan addressnya (npx hardhat node)

<img src="image-2.png" width=50% />

12. Membuat file deploy.js folder script
13. Deploy smart contract ke jaringan lokal (npx hardhat run scripts/deploy.js --network localhost) hingga mendapatkan alamat kontrak  0x5FbDB2315678afecb367f032d93F642f64180aa3

<img src="image-4.png" width=50% />

14. Membuat folder frontend serta file index.html dan app.js untuk menghubungkan antarmuka web dengan MetaMask dan smart contract menggunakan ethers.js
