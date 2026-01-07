const handleOptions = (req,res) => {
    // frontend bir post/put/patch/delete isteği atmadan önce bu isteğin kabul edilip edilmediğini kontrol etmek içinbir OPTİONS isteği atars

    // OPTİONS'a backendten yanıt göndermezsek frontend istek türünün kabul edilmeyeceğini düşünerek asıl isteği göndermez

    // eğer OPTİONS'a doğru header'lara yanıt gönderirsek frontend asıl isteği gönderir

    // * hangi isteklere izin verdiğimizi söyleyelim
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTİONS");

    // * body'e sahip isteklerde hangi formatta veri göndereceğini belirleyen header'a izin verir
    res.setHeader("Access-Contro-Allow-Headers", "Content-Type");

    // * 200 olumlu yanıtı gönder
    res.end(200);
};


module.exports = handleOptions;