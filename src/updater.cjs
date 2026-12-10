const { app, dialog, BrowserWindow } = require("electron");
const { autoUpdater } = require("electron-updater");

// Cada cuánto se vuelve a comprobar si hay versión nueva
// mientras la aplicación sigue abierta.
const CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 horas

let updateReadyPrompted = false;

async function checkForUpdates() {
    try {
        await autoUpdater.checkForUpdates();
    } catch (error) {
        // Sin internet o GitHub no disponible: la app sigue
        // funcionando con normalidad.
        console.warn(
            "[UPDATER] No se pudo comprobar actualizaciones:",
            error.message
        );
    }
}

function initAutoUpdater() {
    // En desarrollo (npm start) no hay instalador que
    // actualizar ni versión publicada con la que comparar.
    if (!app.isPackaged) {
        console.log(
            "[UPDATER] Modo desarrollo: actualizaciones desactivadas."
        );
        return;
    }

    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = true;

    autoUpdater.on("checking-for-update", () => {
        console.log("[UPDATER] Buscando actualizaciones...");
    });

    autoUpdater.on("update-available", (info) => {
        console.log(
            `[UPDATER] Nueva versión disponible: ${info.version}. Descargando...`
        );
    });

    autoUpdater.on("update-not-available", () => {
        console.log("[UPDATER] La aplicación está actualizada.");
    });

    autoUpdater.on("error", (error) => {
        console.warn(
            "[UPDATER] Error:",
            error?.message || error
        );
    });

    autoUpdater.on("update-downloaded", async (info) => {
        console.log(
            `[UPDATER] Versión ${info.version} descargada.`
        );

        if (updateReadyPrompted) {
            return;
        }

        updateReadyPrompted = true;

        const window =
            BrowserWindow.getFocusedWindow() ||
            BrowserWindow.getAllWindows()[0];

        const { response } = await dialog.showMessageBox(
            window,
            {
                type: "info",
                title: "Actualización disponible",
                message: `PC Control Center ${info.version} está lista para instalarse.`,
                detail:
                    "¿Quieres reiniciar ahora para aplicar la actualización? " +
                    "Si eliges «Más tarde», se instalará al cerrar la aplicación.",
                buttons: ["Reiniciar ahora", "Más tarde"],
                defaultId: 0,
                cancelId: 1,
            }
        );

        if (response === 0) {
            // isSilent = true: no vuelve a mostrar el asistente.
            // isForceRunAfter = true: reabre la app al terminar.
            autoUpdater.quitAndInstall(true, true);
        }
    });

    checkForUpdates();

    setInterval(checkForUpdates, CHECK_INTERVAL_MS);
}

module.exports = {
    initAutoUpdater,
};
