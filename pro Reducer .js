document.getElementById("fileInput").addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    // Size in bytes
    const sizeInBytes = file.size;

    // Convert to KB and MB
    const sizeInKB = (sizeInBytes / 1024).toFixed(2);
    const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(2);

    document.getElementById("result").innerHTML =
        `File Size: ${sizeInKB} KB (${sizeInMB} MB)`;
});