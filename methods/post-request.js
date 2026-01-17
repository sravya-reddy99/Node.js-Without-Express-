const bodyParser = require("../util/body-parser")
const crypto = require("crypto")
const writeFile = require("../util/write-to-file")

const postData = async (req,res) => {
    if (req.url == "/api/movies") {
            try {
                let body = await bodyParser(req)
                body.id = crypto.randomUUID()
                req.movies.push(body)
                writeFile(req.movies)
                res.writeHead(201, {"Content-Type": "application/json"})
                res.end(JSON.stringify(body))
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
    else {
        res.statusCode = 404
        res.setHeader("Content-Type", "application/json")
        res.write(JSON.stringify({title: "NOT FOUND", message: "Route not found"}))
        res.end()
    }

}

module.exports = postData