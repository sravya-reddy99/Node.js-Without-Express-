const writeFile = require("../util/write-to-file")
const bodyParser = require("../util/body-parser")

const putData = async (req,res) => {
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
        try {
                let body = await bodyParser(req)
                 const idx = req.movies.findIndex((movie) => movie.id === id)
                if (idx === -1) {
                    res.statusCode = 404
                    res.setHeader("Content-Type", "application/json")
                    res.write(JSON.stringify({title: "Not Found", message: "Movie not found"}))
                    res.end()
                }
                else {
                    req.movies[idx] = {id, ...body} 
                    writeFile(req.movies)
                    res.writeHead(200, {"Content-Type": "application/json"})
                    res.end(JSON.stringify(req.movies[idx]))
                }
            }
            catch (err) {
                console.log(err)
                res.writeHead(400, {"Content-Type": "application/json"})
                res.end(
                    JSON.stringify({
                        title: "Validation Failed",
                        message: "Request body is not valid"
                    })
                )
            }
    }

}

module.exports = putData