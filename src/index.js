import Tree from "./modules/tree.js";

const TEST_DATA = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];

const test = new Tree(TEST_DATA);
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function runApp() {
  console.log("Starting...");
  await delay(3000);
  console.log("Loaded");
  await delay(1000);
  console.log("This is my program");
  console.log("In it I take this array:");
  console.log(TEST_DATA);
  await delay(200);
  console.log("The I print it nicely");
  test.prettyPrint(test.root);
}

runApp();
