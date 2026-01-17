const writeFile = require("../util/write-to-file")

const deleteData = (req,res) => {
    let baseUrl = req.url.substring(0,req.url.lastIndexOf("/"))
    let id = req.url.split("/")[3]
    const regexv4 = new RegExp(`^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$`)

    if (!regexv4.test(id)) {
        res.statusCode = 400
        res.setHeader("Content-Type", "application/json")
        res.write(JSON.stringify({title: "Validation Failed", message: "id is not valid"}))
        res.end()
    }
    else if (regexv4.test(id) && baseUrl === "/api/movies") {
        const idx = req.movies.findIndex((movie) => movie.id === id)
        if (idx === -1) {
            res.statusCode = 404
            res.setHeader("Content-Type", "application/json")
            res.write(JSON.stringify({title: "Not Found", message: "Movie not found"}))
            res.end()
        }
        else {
            req.movies.splice(idx,1)
            writeFile(req.movies)
            res.writeHead(204, {"Content-Type": "application/json"})
            res.end() 
        }
    }
}

module.exports = deleteData