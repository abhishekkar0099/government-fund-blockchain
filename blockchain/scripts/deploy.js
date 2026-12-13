import { network } from "hardhat";

async function main() {
    console.log("Connecting to Sepolia...");

    const { ethers } = await network.connect();

    const provider = ethers.provider;
    const networkInfo = await provider.getNetwork();

    if (networkInfo.chainId !== 11155111n) {
        throw new Error(
            `Wrong network! Expected Sepolia, got chain ID ${networkInfo.chainId}`
        );
    }

    console.log("Connected to Sepolia.");

    const GovernmentFundV1 =
        await ethers.getContractFactory("GovernmentFundV1");

    console.log("Deploying GovernmentFundV1...");

    const governmentFund =
        await GovernmentFundV1.deploy();

    await governmentFund.waitForDeployment();

    const address =
        await governmentFund.getAddress();

    console.log("--------------------------------");
    console.log("DEPLOYMENT SUCCESSFUL");
    console.log("Contract:", "GovernmentFundV1");
    console.log("Network:", "Sepolia");
    console.log("Contract Address:", address);
    console.log("--------------------------------");
}

main().catch((error) => {
    console.error("Deployment failed:", error);
    process.exitCode = 1;
});