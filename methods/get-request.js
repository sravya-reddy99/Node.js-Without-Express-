const getData = (req,res) => {
    let baseUrl = req.url.substring(0,req.url.lastIndexOf("/"))
    console.log(baseUrl)
    console.log(req.url.split("/"))
    let id = req.url.split("/")[3]
    console.log(req.url)
    const regexv4 = new RegExp(`^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$`)
    if(req.url === "/api/movies") {
        res.statusCode = 200
        res.setHeader("Content-Type", "application/json")
        res.write(JSON.stringify(req.movies))
        res.end()
    }
    else if (!regexv4.test(id)) {
        res.statusCode = 400
        res.setHeader("Content-Type", "application/json")
        res.write(JSON.stringify({title: "Validation Failed", message: "id is not valid"}))
        res.end()
    }
    else if (regexv4.test(id) && baseUrl === "/api/movies") {
        const movie = req.movies.filter((item) => item.id === id)
        console.log(movie)
        if (movie.length > 0) {
            res.statusCode = 200
            res.setHeader("content-Type", "application/json")
            res.write(JSON.stringify(movie))
            res.end()
        }
        else {
            res.statusCode = 404
            res.setHeader("Content-Type", "application/json")
            res.write(JSON.stringify({title: "NOT FOUND", message: "Movie not found"}))
            res.end()
        }
    }
    else {
        res.statusCode = 404
        res.setHeader("Content-Type", "application/json")
        res.write(JSON.stringify({title: "NOT FOUND", message: "Route not found"}))
        res.end()
    }
}

module.exports = getData