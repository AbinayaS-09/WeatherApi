const express = require("express")

const bodyparser = require("body-parser")
const http = require("https")

const port = 4000
const app =express()

app.set("view engine","ejs")

app.use(bodyparser.urlencoded({extended:true}))

app.use(express.static('public'))



app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/html/index.html")
})

app.post("/",(req,res)=>{
    const city = req.body.cityname
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=f3a419ab7ab02bcafdccf93381e74575`;

    http.get(url,(response)=>{
        response.on("data",(data)=>{
            const weatherdata = JSON.parse(data)
            console.log(weatherdata);
            
            res.render("result",{
                /* weather: [
    {
      id: 804,
      main: 'Clouds',
      description: 'overcast clouds',
      icon: '04d'
    }
  ],
  base: 'stations',
  main: {
    temp: 300.52,*/
                name:weatherdata.name,
                temp:weatherdata.main.temp
            })
        })
    })
})

app.listen(port,()=>{
    console.log(`server is up and running on port ${port}`);
    
})