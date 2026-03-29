import FreighterApi from "@stellar/freighter-api";
import * as StellarSdk from "@stellar/stellar-sdk";

/* CREATE SERVER */
const server = new StellarSdk.Horizon.Server(
  "https://horizon-testnet.stellar.org"
);

/* CHECK CONNECTION */
export async function cheackConnection() {
  try {
    const response =
      await FreighterApi.isConnected();

    console.log("Wallet connected:", response);

    return response.isConnected;

  } catch (error) {
    console.error(
      "Connection error:",
      error
    );
    return false;
  }
}

/* GET PUBLIC KEY */
export async function retrievePublicKey() {
  try {

    await FreighterApi.requestAccess();

    const response =
      await FreighterApi.getAddress();

    console.log(
      "Address response:",
      response
    );

    return response.address;

  } catch (error) {

    console.error(
      "Public key error:",
      error
    );

    return null;
  }
}

/* GET BALANCE */
export async function getBalance(
  publicKey
) {
  try {

    if (!publicKey) return "0";

    const account =
      await server.loadAccount(
        publicKey
      );

    const balanceObj =
      account.balances.find(
        (b) =>
          b.asset_type === "native"
      );

    if (!balanceObj) return "0";

    console.log(
      "Balance:",
      balanceObj.balance
    );

    return balanceObj.balance;

  } catch (error) {

    console.error(
      "Balance error:",
      error
    );

    return "0";
  }
}