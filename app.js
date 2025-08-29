const express = require('express')
const app = express()
const port = 5000

app.get('/', (req, res) => {
  res.send('Hello World!WELCOME TO EC2 ENVIRONMENET')
})

app.listen(port, () => {
  console.log(`Backend app listening on port ${port}`)
})
