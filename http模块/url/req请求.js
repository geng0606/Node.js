//ctrl+C: 停止服务器
const http = require('http')
const server = http.createServer()
//req是请求对象，包含了与客户端相关的数据和属性
server.on('request',(req) => {
    //req.url是客户请求的url地址
    const url = req.url
    const method = req.methood
    const str = 'Your requst url is ${url},and request methon is ${method}'
    console.log(str)
})

server.listen(80,() => {
    console.log('server running at http://127.0.0.1')
})