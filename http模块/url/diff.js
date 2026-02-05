
//根据不同的url响应不同的html
const http = require('http')
const server = http.createServer()

server.on('request',(req,res)=>{
    const url = req.url         //获取请求的url
    let content = '<h1>404 Not found <h1>'      //设置默认内容为404 Not found

    if(url === '/' || url === '/index.html'){   //用户请求首页
        content = '<h1>首页<h1>'
    }else if(url === '/about.html'){
        content = '<h1>关于页面<h1>'
    }
    //设置响应头Content-Type','text/html; charset=utf-8，防止中文乱码
    res.setHeader('Content-Type','text/html; charset=utf-8')
    //调用res.end()方法，向客户端发送指定内容，并结束这次请求的处理过程
    res.end(content)
})
server.listen(80,() => {

    console.log('server running at http://127.0.0.1')
})