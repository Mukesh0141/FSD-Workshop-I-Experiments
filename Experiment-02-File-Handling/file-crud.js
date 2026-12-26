const fs = require("fs/promises");
const path = require("path");

const fileName = "notes.txt";
const dirName = "sample-dir";

async function runFileAndDirCrud() {
  try {
    // 1. Create file
    await fs.writeFile(fileName, "FSD Workshop-I\n", "utf-8");
    console.log("File created.");

    // 2. Read file
    const originalContent = await fs.readFile(fileName, "utf-8");
    console.log("Original content:");
    console.log(originalContent.trimEnd());

    // 3. Update (append) file
    await fs.appendFile(fileName, "Learning Node.js file system module.\n", "utf-8");
    const updatedContent = await fs.readFile(fileName, "utf-8");
    console.log("\nUpdated content:");
    console.log(updatedContent.trimEnd());

    // 4. Delete file
    await fs.unlink(fileName);
    console.log("\nFile deleted.");

    // Verify file deletion
    try {
      await fs.access(fileName);
    } catch {
      console.log(`\nVerification: ${fileName} is no longer present after the program completes.`);
    }

    // 5. Directory CRUD operations
    await fs.mkdir(dirName, { recursive: true });
    console.log(`\nDirectory created: ${dirName}`);

    await fs.writeFile(path.join(dirName, "info.txt"), "Directory CRUD test", "utf-8");
    const dirItems = await fs.readdir(dirName);
    console.log("Directory contents:", dirItems);

    await fs.rm(dirName, { recursive: true, force: true });
    console.log(`Directory deleted: ${dirName}`);
  } catch (err) {
    console.error("File system error:", err.message);
  }
}

runFileAndDirCrud();
