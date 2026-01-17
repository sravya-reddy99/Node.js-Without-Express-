const fs = require("fs")
const path = require("path")

const writeFile = (data) => {
    try {
        fs.writeFileSync(path.join(__dirname, "..", "data", "movies.json"), JSON.stringify(data), "utf-8")

    }
    catch (err) {
        console.log(err)
    }
}

module.exports = writeFile