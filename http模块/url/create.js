// 创建web服务器
// 导入http模块--创建web服务器实例--为服务器绑定监听事件--启动服务器
const http = require('http')
// 创建web服务器实例
const server = http.createServer()
// 用服务器实例的.on()方法,绑定request事件，处理客户端请求
server.on('request', function (req, res) {
    //客户请求服务器，触发request事件，从而调用事件处理函数
    console.log('Someone visit our web server')
    // 向客户端返回响应，结束请求
    res.end('Hello, Node.js Server!')
})
// 启动服务器，端口改为8080（避免权限问题），修复拼写错误
server.listen(8080, function () {
    console.log('server running at http://127.0.0.1:8080')
})
// //调用server.listen(端口号，cb回调)方法，启动web服务器
// server.listen(80,function() {

//     console.log('server running at http://127.0.0.1')
// })