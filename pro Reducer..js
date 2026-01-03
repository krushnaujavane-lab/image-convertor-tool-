document.getElementById("fileInput").addEventListener("change", function () {
    const file = this.files[0];
    const maxSizeMB = 2; // 2 MB limit

    if (!file) return;

    const sizeInMB = file.size / (1024 * 1024);

    if (sizeInMB > maxSizeMB) {
        alert("File size 2MB पेक्षा जास्त आहे!");
        this.value = ""; // file remove
    } else {
        alert("File upload allowed ✅");
    }
});