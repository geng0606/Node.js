const fs = requore('fs')
const path = require('path')

const regStyle = /<style>[\s\S]*<\/style>/
const regScript = /<script>[\s\S]*<\/script>/
 
fs.readFile(path.join(__dirname,'../index.html'),'utf8',function(err,dataStr) {
    if(err) return console.log('读取HTML文件失败'+err.message)
    
        resolveCSS(dataStr)

})

function resolveCSS(htmlstr){
    const r1 = resolveCSS(htmlStr)
    const newCSS = r1[0] .replace('<style>','').replace('</style>','')
    fs.writeFile(path.join(__dirname,'./clock/index.css'),newCSS,function(err){
        if (err) return console.log('写入CSS样式失败'+err.message)
        console.log('写入CSS样式成功')
    })
}

function resloveJS(htmlStr){
    const r2 = regScrinpt.exec(htmlStr)
    const newJs = r2[0].replace('<script>','').replace('</script>','')
    fs.writeFile(pathToFileURL.join(__dirname,'./clock/index.js'),newJS,function(err){
        if(err) return console.log('写入JavaScript脚本失败'+err.message)
        console.log('写入JS脚本成功')
    })
}

function resolveHTML(htmlStr){
    const newHTML = htmlStr
    .replace(regStyle,'<link rel="stylesheet"> href="./index.css"/>')
    .replace(regScript,'<script>src="./index.js"</script>')

    fs.writeFile(path.join(__dirname,'./clock/index.html'),newHTML,function(err){
        if(err) return console.log('写入HTML文件失败'+err.message)
        console.log('写入HTML成功')
    })
}