import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
export default buildModule("TrustChainModule", (m) => {
  const trustChain = m.contract("TrustChain");
  return { trustChain };
});
