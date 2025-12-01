const chokidar = require('chokidar');
const fs = require('fs-extra');
const path = require('path');

// =========================
// CONFIG
// =========================
const sourceDir = "D:/SOURCE_FOLDER";
const destinationDir = "E:/DESTINATION_FOLDER";

// Ensure destination exists
fs.ensureDirSync(destinationDir);

// Function to sync file or folder
async function syncItem(srcPath) {
    const relativePath = path.relative(sourceDir, srcPath);
    const destPath = path.join(destinationDir, relativePath);

    try {
        await fs.copy(srcPath, destPath, { overwrite: true });
        console.log(`✔ Synced: ${relativePath}`);
    } catch (err) {
        console.error(`❌ Failed to sync: ${relativePath}`, err);
    }
}

// Function to remove deleted files/folders
async function removeItem(srcPath) {
    const relativePath = path.relative(sourceDir, srcPath);
    const destPath = path.join(destinationDir, relativePath);

    try {
        await fs.remove(destPath);
        console.log(`🗑 Removed: ${relativePath}`);
    } catch (err) {
        console.error(`❌ Failed to remove: ${relativePath}`, err);
    }
}

// =========================
// WATCHER
// =========================
console.log("🔄 Folder Sync Started...");
console.log("Watching:", sourceDir);

chokidar.watch(sourceDir, { persistent: true, ignoreInitial: false })
    .on("add", syncItem)
    .on("change", syncItem)
    .on("addDir", syncItem)
    .on("unlink", removeItem)
    .on("unlinkDir", removeItem);
