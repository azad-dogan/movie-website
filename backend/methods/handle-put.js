const bodyParser = require("../utils/body-parser");
const validateData = require("../utils/validate-data");
const fs = require("fs")

const handlePut = async (req, res) => {
    // url'deki id parametresine eriş
    const id = req.url.split("/")[2];

    // isteği body bölümündeki veriye eriş
    const body = await bodyParser(req);

    // body kısmındaki veride eksik bir alan varmı kontrol et
    validateData(body, res);

    // Json dosyasındaki içeriği al
    const movies = json.parse(fs.readFileSync("./data/movies.json", "utf-8"))

    // güncellenecek elemanın dizideki sırasını bul
    const index = movies.findIndex(movie => movie.id === id)

    // dizideki ilgili elemanı güncelle
    movies[index] = {
        ...body,
        id,
    };

    //JSON dosyasını güncelle
    fs.writeFileSync("./data/movies.json", JSON.stringify(movies), "utf-8");

    // clienta cevap gönder
    return res.end(JSON.stringify(movies[index]));
};

module.exports = handlePut;