function getNode(id) { return document.getElementById(id); }
function showNotice(message) {
    var notify = getNode('notify');
    var log = getNode('log');
    if (!notify || !log) return;
    notify.style.display = '';
    notify.className = 'notification';
    log.innerHTML = '<h1>' + message + '</h1>';
}
function ani2() {
    var notify = getNode('notify');
    if (!notify) return;
    notify.className = 'notification2';
    setTimeout(hide, 400);
}
function hide() {
    var notify = getNode('notify');
    if (notify) notify.style.display = 'none';
}
function awaitpl() {
    showNotice('در حال بارگذاری پیلود...');
    setTimeout(function () { showNotice(typeof LoadedMSG === 'string' ? LoadedMSG : 'پیلود با موفقیت اجرا شد!'); }, 800);
    setTimeout(ani2, 4000);
}
function load_exploit() { setTimeout(function () { showNotice('در حال اجرای جیلبریک... لطفاً صبر کنید'); }, 50); }
function load_exploit_already() {
    setTimeout(function () { showNotice('جیلبریک از قبل روی کنسول فعال است!'); }, 50);
    setTimeout(ani2, 4000);
}
function goldhen_already() {
    setTimeout(function () { showNotice('سرویس BinLoader در GoldHEN از قبل فعال است.'); }, 50);
    setTimeout(ani2, 4000);
}
function load_exploit_done() {
    setTimeout(function () { showNotice('جیلبریک موفق بود! GoldHEN v2.4b18.10 اجرا شد'); }, 50);
    setTimeout(ani2, 4000);
}
function LoadFromGHBLS(PLfile) {
    var statusReq = new XMLHttpRequest();
    statusReq.open('GET', 'http://127.0.0.1:9090/status', true);
    statusReq.timeout = 1800;
    statusReq.onload = function () {
        var response;
        try { response = JSON.parse(statusReq.responseText || '{}'); }
        catch (e) { alert('پاسخ سرور BinLoader نامعتبر است.'); return; }
        if ((statusReq.status !== 200 && statusReq.status !== 304) || response.status !== 'ready') {
            alert(response.status === 'busy' ? 'سرور BinLoader مشغول است. چند لحظه بعد دوباره امتحان کنید.' : 'سرور BinLoader آماده نیست.');
            return;
        }
        getPayload(PLfile, function (payloadReq) {
            if ((payloadReq.status === 200 || payloadReq.status === 304) && payloadReq.response) {
                sendPayload('http://127.0.0.1:9090', payloadReq.response, function (sendReq) {
                    if (sendReq.status === 200 || sendReq.status === 304 || sendReq.status === 0) awaitpl();
                    else alert('ارسال پیلود ناموفق بود. دوباره تلاش کنید.');
                });
            } else alert('فایل پیلود بارگذاری نشد.');
        });
    };
    statusReq.onerror = function () { alert('سرور BinLoader در حال اجرا نیست. ابتدا جیلبریک را فعال کنید.'); };
    statusReq.ontimeout = statusReq.onerror;
    statusReq.send();
}
function CalcTime(dur) {
    hrs = Math.floor(dur / 1000 / 60 / 60);
    min = Math.floor(dur / 1000 / 60 - hrs * 60);
    sec = Math.floor(dur / 1000 - min * 60);
    mil = dur.toString().slice(-3);
    if (min !== 0) ShowDuration = ' - زمان اجرا: ' + min + ' دقیقه و ' + sec + ' ثانیه';
    else ShowDuration = ' - زمان اجرا: ' + sec + ' ثانیه';
}
function StartTimer() { StartTime = Date.now(); }
function EndTimer() { EndTime = Date.now(); CalcTime(EndTime - StartTime); document.title += ShowDuration; }
