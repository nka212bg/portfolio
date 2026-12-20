// Service worker
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then()
        .catch(err => console.log(`sw error init -> ${err}`))
}
