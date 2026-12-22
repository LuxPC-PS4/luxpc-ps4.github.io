var LoadedMSG = "پیلود با موفقیت اجرا شد!";
var payloadRequestInFlight = false;

function xhrSucceeded(req) {
    return req.status === 200 || req.status === 304 || (req.status === 0 && req.response);
}

function getPayload(payload, onLoadEndCallback) {
    var req = new XMLHttpRequest();
    req.open('GET', payload, true);
    req.responseType = 'arraybuffer';
    req.timeout = 15000;
    req.onload = function (event) { if (onLoadEndCallback) onLoadEndCallback(req, event); };
    req.onerror = function (event) { if (onLoadEndCallback) onLoadEndCallback(req, event); };
    req.ontimeout = req.onerror;
    req.send();
}

function sendPayload(url, data, onLoadEndCallback) {
    var req = new XMLHttpRequest();
    req.open('POST', url, true);
    req.timeout = 15000;
    req.onload = function (event) { if (onLoadEndCallback) onLoadEndCallback(req, event); };
    req.onerror = function (event) { if (onLoadEndCallback) onLoadEndCallback(req, event); };
    req.ontimeout = req.onerror;
    req.send(data);
}

function setPayloadStatus(message) {
    var status = document.getElementById('msgs2');
    if (status) status.innerHTML = message;
}

function finishPayloadRequest() { payloadRequestInFlight = false; }

function Loadpayloadonline(PLfile) {
    window.payload_path = PLfile;
    if (typeof window.toogle_payload === 'function') {
        window.toogle_payload(PLfile);
    } else {
        setPayloadStatus('ابتدا صبر کنید جیلبریک کامل شود، سپس دوباره این پیلود را انتخاب کنید.');
    }
}

function fallbackToExploitLoader(PLfile) {
    finishPayloadRequest();
    Loadpayloadonline(PLfile);
}

function Loadpayloadlocal(PLfile) {
    if (payloadRequestInFlight) {
        alert('یک درخواست پیلود دیگر در حال انجام است.');
        return;
    }

    payloadRequestInFlight = true;
    setPayloadStatus('در حال بررسی سرور BinLoader در GoldHEN...');

    var statusReq = new XMLHttpRequest();
    statusReq.open('GET', 'http://127.0.0.1:9090/status', true);
    statusReq.timeout = 1800;
    statusReq.onload = function () {
        var responseJson;
        try { responseJson = JSON.parse(statusReq.responseText || '{}'); }
        catch (e) { fallbackToExploitLoader(PLfile); return; }

        if (!xhrSucceeded(statusReq) || responseJson.status !== 'ready') {
            if (responseJson.status === 'busy') {
                finishPayloadRequest();
                alert('سرور BinLoader مشغول است. لحظاتی بعد دوباره تلاش کنید.');
            } else {
                fallbackToExploitLoader(PLfile);
            }
            return;
        }

        setPayloadStatus('در حال دریافت فایل پیلود...');
        getPayload(PLfile, function (payloadReq) {
            if (!xhrSucceeded(payloadReq) || !payloadReq.response) {
                fallbackToExploitLoader(PLfile);
                return;
            }

            setPayloadStatus('در حال ارسال پیلود به GoldHEN...');
            sendPayload('http://127.0.0.1:9090', payloadReq.response, function (sendReq) {
                finishPayloadRequest();
                if (xhrSucceeded(sendReq)) {
                    if (typeof window.awaitpl === 'function') window.awaitpl();
                } else {
                    setPayloadStatus('ارسال پیلود ناموفق بود. لطفاً دوباره امتحان کنید.');
                }
            });
        });
    };
    statusReq.onerror = function () { fallbackToExploitLoader(PLfile); };
    statusReq.ontimeout = statusReq.onerror;
    statusReq.send();
}

function loadPayloadWithConfirmation(file, label, question) {
    if (!confirm(question)) return;
    LoadedMSG = 'پیلود ' + label + ' با موفقیت اجرا شد!';
    Loadpayloadlocal(file);
}

function load_PSFreeFix() { loadPayloadWithConfirmation('./payloads/ps4-psfree-fix.bin', 'PSFree Fix', 'آیا می‌خواهید پیلود PSFree Fix اجرا شود؟'); }
function load_app2usb() { loadPayloadWithConfirmation('./payloads/app2usb.bin', 'App2USB', 'آیا پیلود App2USB برای انتقال بازی به USB اجرا شود؟'); }
function load_appcache_install() { loadPayloadWithConfirmation('./payloads/appcache-install.bin', 'AppCache Install', 'آیا پیلود نصب AppCache اجرا شود؟'); }
function load_backup() { loadPayloadWithConfirmation('./payloads/backup.bin', 'Backup', 'آیا پیلود تهیه بکاپ سیستم روی USB اجرا شود؟'); }
function load_disable_updates() { loadPayloadWithConfirmation('./payloads/disable-updates.bin', 'غیرفعال‌سازی آپدیت', 'آیا پیلود مسدود کردن آپدیت سیستم اجرا شود؟'); }
function load_enable_updates() { loadPayloadWithConfirmation('./payloads/enable-updates.bin', 'فعال‌سازی آپدیت', 'آیا پیلود فعال‌سازی مجدد آپدیت سیستم اجرا شود؟'); }
function load_ftp() { loadPayloadWithConfirmation('./payloads/ftp.bin', 'سرور FTP', 'آیا سرور FTP روی کنسول فعال شود؟'); }
function load_history_blocker() { loadPayloadWithConfirmation('./payloads/history-blocker.bin', 'مسدودکننده تاریخچه', 'آیا پیلود مسدودکننده تاریخچه مرورگر اجرا شود؟'); }
function load_ps4debug() { loadPayloadWithConfirmation('./payloads/ps4debug.bin', 'PS4Debug', 'آیا پیلود PS4Debug اجرا شود؟'); }
function load_pup_decrypt() { loadPayloadWithConfirmation('./payloads/pup-decrypt.bin', 'رمزگشایی PUP', 'آیا پیلود رمزگشایی PUP اجرا شود؟'); }
function load_restore() { loadPayloadWithConfirmation('./payloads/restore.bin', 'بازگردانی بکاپ', 'آیا پیلود بازگردانی اطلاعات سیستم اجرا شود؟'); }
function load_rif_renamer() { loadPayloadWithConfirmation('./payloads/rif-renamer.bin', 'تغییر نام RIF', 'آیا پیلود مدیریت لایسنس RIF اجرا شود؟'); }
function load_webrte() { loadPayloadWithConfirmation('./payloads/WebRTE_900.bin', 'WebRTE', 'آیا پیلود WebRTE اجرا شود؟'); }

window.getPayload = getPayload;
window.sendPayload = sendPayload;
window.Loadpayloadlocal = Loadpayloadlocal;
window.Loadpayloadonline = Loadpayloadonline;
window.load_PSFreeFix = load_PSFreeFix;
window.load_app2usb = load_app2usb;
window.load_appcache_install = load_appcache_install;
window.load_backup = load_backup;
window.load_disable_updates = load_disable_updates;
window.load_enable_updates = load_enable_updates;
window.load_ftp = load_ftp;
window.load_history_blocker = load_history_blocker;
window.load_ps4debug = load_ps4debug;
window.load_pup_decrypt = load_pup_decrypt;
window.load_restore = load_restore;
window.load_rif_renamer = load_rif_renamer;
window.load_webrte = load_webrte;
