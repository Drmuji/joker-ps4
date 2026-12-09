let timerId = null; 
const label = document.getElementById('autoJbLabel');
const checkbox = document.getElementById('autoJbInput');
const jeilbrekBtn = document.getElementById('jeilbrek');
const UAElement = document.getElementById("UA");
const cacheStatus = document.getElementById("cache-status");
const toast = document.getElementById("emx-toast");
const toastMessage = document.getElementById("emx-toast-message");
let cacheBusy = false;

const storedAutoJb = localStorage.getItem("autoJb");
let autoJbValue = storedAutoJb !== null ? storedAutoJb === "true" : false;

// Reliability migration: never inherit an old automatic launch loop.
if (localStorage.getItem("emxLowMemoryV2") !== "1") {
    autoJbValue = false;
    localStorage.setItem("autoJb", "false");
    localStorage.setItem("emxLowMemoryV2", "1");
}

// choose one of kernel exploits
var exploitChain = localStorage.getItem("exploitChain") || "lapse";
const netctrlRadio = document.getElementById("netctrl-exploit");
const lapseRadio = document.getElementById("lapse-exploit");
const kexForm = document.getElementById('kernel-options');

// Show user agent
UAElement.innerText += " " + navigator.userAgent;

kexForm.addEventListener("change", function (event) {
    localStorage.setItem("exploitChain", event.target.value);
    exploitChain = event.target.value;
});

// jailbreak execution
jeilbrekBtn.addEventListener("click", function (e){
    if (cacheBusy) return;
    jeilbrekBtn.disabled = true;
    stopInterval();
    cacheStatus.textContent = "Running CSSFontFace + " + exploitChain + "…";
    doJb();
});

checkbox.addEventListener('change', function () {
    localStorage.setItem("autoJb", checkbox.checked);
    if (checkbox.checked == true && jeilbrekBtn.disabled == false) {
        jailbreakCountdown();
        return;
    }

    stopInterval();
});

function stopInterval(){
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
    label.textContent = "Auto Jailbreak";
}

function jailbreakCountdown() {   
    stopInterval();

    let countdown = 5;
    label.textContent = `Auto Jailbreaking in: ${countdown}`;
    timerId = setInterval(() => {
        countdown--;
        label.textContent = `Auto Jailbreaking in: ${countdown}`;

        if (countdown < 0) {
            jeilbrekBtn.disabled = true; 
            clearInterval(timerId);
            timerId = null;
            label.textContent = 'Executing';
            doJb();
        }
    }, 1000);
}

function cacheProgress(e) {
    var Percent = (Math.round(e.loaded / e.total * 100));
    document.title = "Caching: " + Percent + "%";
    cacheBusy = true;
    jeilbrekBtn.disabled = true;
    cacheStatus.textContent = "Preparing offline host: " + Percent + "%";
}

function displayCacheProgress() {
    cacheBusy = false;
    jeilbrekBtn.disabled = false;
    cacheStatus.textContent = "Offline host ready";
    setTimeout(function () {
        // show a tick
        document.title = "\u2713";
    }, 1000);
    setTimeout(function () {
        // location.reload();
        document.title = "CSSFontFace exploit";
    }, 3000);
}

function showEmxComplete(payloadLoaded) {
    cacheBusy = false;
    cacheStatus.textContent = "Complete — GoldHEN ready";
    toastMessage.textContent = payloadLoaded
        ? "Jailbreak complete. GoldHEN payload loaded."
        : "GoldHEN was already active for this boot.";
    toast.className = "show";
    document.title = "\u2713 EMX GoldHEN Ready";
    sessionStorage.setItem("emxGoldhenReady", "true");
}

document.addEventListener("DOMContentLoaded", function() {
    // Cache handling
    if (window.applicationCache) {
        window.applicationCache.addEventListener("checking", function () {
            cacheBusy = true;
            jeilbrekBtn.disabled = true;
            cacheStatus.textContent = "Checking offline host…";
        }, false);
        window.applicationCache.addEventListener("downloading", function () {
            cacheBusy = true;
            jeilbrekBtn.disabled = true;
            cacheStatus.textContent = "Preparing offline host…";
        }, false);
        window.applicationCache.addEventListener("progress", cacheProgress, false);
        window.applicationCache.oncached = function (e) { displayCacheProgress(); };
        window.applicationCache.onupdateready = function (e) { displayCacheProgress(); };
        window.applicationCache.onnoupdate = function () { displayCacheProgress(); };
        window.applicationCache.onerror = function () {
            cacheBusy = false;
            jeilbrekBtn.disabled = false;
            cacheStatus.textContent = "Online launch ready (offline cache check failed)";
        };
    } else {
        cacheStatus.textContent = "Launch ready";
    }

    // choose prefered exploit chain
    if (exploitChain == "netctrl") {
        netctrlRadio.checked = true;
    } else {
        lapseRadio.checked = true;
    }

    // apply autojb localStorage value
    checkbox.checked = autoJbValue;

    if (autoJbValue) jailbreakCountdown();
});
