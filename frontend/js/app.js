
const API_URL = "/api";

async function loadSystemData() {
    try {
        const response = await fetch(`${API_URL}/system`);

        if (!response.ok) {
            throw new Error("API nicht erreichbar");
        }

        const data = await response.json();

        document.getElementById("connection-status").textContent =
            "Verbunden";

        document.getElementById("hostname").textContent =
            data.hostname;

        document.getElementById("info-hostname").textContent =
            data.hostname;

        document.getElementById("cpu-value").textContent =
            `${data.cpu_percent} %`;

        document.getElementById("cpu-bar").style.width =
            `${data.cpu_percent}%`;

        document.getElementById("ram-value").textContent =
            `${data.memory.percent} %`;

        document.getElementById("ram-bar").style.width =
            `${data.memory.percent}%`;

        document.getElementById("ram-detail").textContent =
            `${formatBytes(data.memory.used)} von ${formatBytes(data.memory.total)}`;

        document.getElementById("disk-value").textContent =
            `${data.disk.percent} %`;

        document.getElementById("disk-bar").style.width =
            `${data.disk.percent}%`;

        document.getElementById("disk-detail").textContent =
            `${formatBytes(data.disk.used)} von ${formatBytes(data.disk.total)}`;

        document.getElementById("temp-value").textContent =
            data.temperature !== null
                ? `${data.temperature.toFixed(1)} °C`
                : "Nicht verfügbar";

        document.getElementById("network-received").textContent =
            formatBytes(data.network.bytes_recv);

        document.getElementById("network-sent").textContent =
            formatBytes(data.network.bytes_sent);

        document.getElementById("network-detail").textContent =
            `${formatPacketCount(data.network.packets_recv)} empfangen · ` +
            `${formatPacketCount(data.network.packets_sent)} gesendet`;

        document.getElementById("cpu-cores").textContent =
            data.cpu_cores;

        document.getElementById("platform").textContent =
            data.platform;

        document.getElementById("last-update").textContent =
            new Date().toLocaleTimeString("de-DE");

    } catch (error) {
        console.error("Dashboard-Fehler:", error);

        document.getElementById("connection-status").textContent =
            "Verbindung fehlgeschlagen";
    }
}

function formatBytes(bytes) {
    const units = ["B", "KB", "MB", "GB", "TB"];
    let value = bytes;
    let unitIndex = 0;

    while (value >= 1024 && unitIndex < units.length - 1) {
        value /= 1024;
        unitIndex++;
    }

    const decimals = unitIndex === 0 ? 0 : 2;
    return `${value.toFixed(decimals)} ${units[unitIndex]}`;
}

function formatPacketCount(packets) {
    return new Intl.NumberFormat("de-DE").format(packets);
}

// Erste Aktualisierung
loadSystemData();

// Alle 5 Sekunden aktualisieren
setInterval(loadSystemData, 5000);
