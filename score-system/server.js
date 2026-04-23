const express = require('express')
const fs = require('fs')
const app = express()
const port = 3000

app.use(express.json())
app.use(express.static(__dirname))

const dbFile = './data.json'

if (!fs.existsSync(dbFile)) {
  fs.writeFileSync(dbFile, '[]', 'utf8')
}

// 获取全部评价
app.get('/api/getAll', (req, res) => {
  const data = JSON.parse(fs.readFileSync(dbFile, 'utf8'))
  res.send(data)
})

// 提交评价
app.post('/api/add', (req, res) => {
  let list = JSON.parse(fs.readFileSync(dbFile, 'utf8'))
  list.push(req.body)
  fs.writeFileSync(dbFile, JSON.stringify(list, null, 2), 'utf8')
  res.send({ code: 200, msg: 'ok' })
})

// 删除单条
app.post('/api/del', (req, res) => {
  let list = JSON.parse(fs.readFileSync(dbFile, 'utf8'))
  list.splice(req.body.index, 1)
  fs.writeFileSync(dbFile, JSON.stringify(list, null, 2), 'utf8')
  res.send({ code: 200 })
})

// 清空所有
app.post('/api/clear', (req, res) => {
  fs.writeFileSync(dbFile, '[]', 'utf8')
  res.send({ code: 200 })
})

app.listen(port, () => {
  console.log('系统已启动：http://localhost:3000')
})
