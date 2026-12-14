const connectBtn = document.getElementById("connectMetaMaskBtn");
const walletAddressEl = document.getElementById("walletAddress");
const walletBalanceEl = document.getElementById("walletBalance");

function formatWeiToEth(weiHexOrBigInt) {
  // Jika memakai ethers v6:
  if (typeof ethers !== "undefined" && ethers.formatEther) {
    return `${Number(ethers.formatEther(weiHexOrBigInt)).toFixed(4)} ETH`;
  }
  // Jika memakai ethers v5:
  if (typeof ethers !== "undefined" && ethers.utils?.formatEther) {
    return `${Number(ethers.utils.formatEther(weiHexOrBigInt)).toFixed(4)} ETH`;
  }
  // Fallback manual tanpa library ethers:
  const weiBigInt = BigInt(weiHexOrBigInt);
  const ethValue = Number(weiBigInt) / 1e18;
  return `${ethValue.toFixed(4)} ETH`;
}

async function updateWalletInfo(address) {
  if (!address) {
    if (walletAddressEl) walletAddressEl.textContent = "-";
    if (walletBalanceEl) walletBalanceEl.textContent = "-";
    if (connectBtn) {
      connectBtn.textContent = "Hubungkan ke MetaMask";
      connectBtn.style.backgroundColor = "#f6851b";
    }
    return;
  }

  if (walletAddressEl) walletAddressEl.textContent = address;
  if (connectBtn) {
    connectBtn.textContent = "Terhubung";
    connectBtn.style.backgroundColor = "#198754";
  }

  const balanceHex = await window.ethereum.request({
    method: "eth_getBalance",
    params: [address, "latest"],
  });

  if (walletBalanceEl) {
    walletBalanceEl.textContent = formatWeiToEth(balanceHex);
  }
}

async function connectMetaMask() {
  if (typeof window.ethereum === "undefined") {
    alert("MetaMask belum terpasang di browser.");
    return;
  }

  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    await updateWalletInfo(accounts[0]);
  } catch (error) {
    console.error("Gagal terhubung ke MetaMask:", error);
    alert("Koneksi dibatalkan atau gagal.");
  }
}

if (connectBtn) {
  connectBtn.addEventListener("click", connectMetaMask);
}

if (typeof window.ethereum !== "undefined") {
  window.ethereum.on("accountsChanged", async (accounts) => {
    await updateWalletInfo(accounts.length > 0 ? accounts[0] : null);
  });

  window.ethereum.on("chainChanged", () => {
    window.location.reload();
  });
}