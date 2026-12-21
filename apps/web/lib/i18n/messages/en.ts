/** Default English message catalog. Every other locale falls back to these keys. */
export const en = {
  "layout.skipToContent": "Skip to content",
  "walletModal.title": "Connect a wallet",
  "walletModal.close": "Close",
  "walletModal.chain": "Chain",
  "walletModal.blurb.solanaPays":
    "Pays for and signs a transfer that starts on Solana, and fills in your Solana address as the recipient.",
  "walletModal.blurb.stellarMany": "Pays for and signs a transfer that starts on Stellar.",
  "walletModal.blurb.stellar": "Pays for the transfer and signs it. Required to send.",
  "walletModal.blurb.solana": "Fills in your Solana address as the recipient.",
  "walletModal.blurb.evmMany":
    "Pays for and signs a transfer that starts on an EVM chain, fills in a recipient, and completes a claim.",
  "walletModal.blurb.evm": "Fills in your Arc address as the recipient, and completes a claim.",
  "walletModal.blurb.sui": "Pays for and signs a transfer that starts on Sui.",
  "walletModal.blurb.aptos": "Pays for and signs a transfer that starts on Aptos.",
  "walletModal.connectedWith": "Connected · {wallet}",
  "walletModal.disconnect": "Disconnect",
  "walletModal.noneDetected":
    "No {chain} wallet detected in this browser. Install one and reload this page.",
  "walletModal.checkWallet": "Check your wallet…",
  "walletModal.cancel": "Cancel",
  "walletModal.connected": "Connected",
  "walletModal.passkeyWallet": "Passkey wallet",
  "walletModal.detected": "Detected",
  "walletModal.notDetected": "Not detected · try anyway",
  "walletModal.get": "Get {wallet}",
  "walletModal.comingSoon": "Coming soon",
  "notFound.metaTitle": "Page not found",
  "notFound.code": "ERROR 404",
  "notFound.title": "Nothing lives at this address.",
  "notFound.body":
    "The link may be old or mistyped. Your funds are not affected by a missing page: a transfer you started is still on chain, and you can follow it from the claim page with its hash.",
  "notFound.openBridge": "Open the bridge",
  "notFound.routes": "Routes",
  "notFound.routesNote": "Every chain pair we move USDC between.",
  "notFound.claim": "Claim a transfer",
  "notFound.claimNote": "Finish a transfer that has not arrived.",
  "notFound.nearIntents": "NEAR Intents",
  "notFound.nearIntentsNote": "Send USDC into any NEAR Intents asset.",
  "notFound.docs": "Docs",
  "notFound.docsNote": "API, SDK and mainnet proof.",
  "notFound.contract": "Stellar contract",
  "error.title": "Something went wrong",
  "error.body": "Something on this page broke. Any USDC you already burned is safe on chain.",
  "error.retry": "Try again",
  "error.findTransfer": "Find my transfer",
} as const;

export type MessageKey = keyof typeof en;
export type MessageCatalog = Partial<Record<MessageKey, string>>;
