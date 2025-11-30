// console.log("path module")

import path from "path";

//join two  or more file
const fullpath= path.join('/path','index.py','file.java')

// console.log("files join= ",fullpath)
//index.py,text.java

//absolute path

const absolutepth= path.resolve();
// console.log("absolute path = ",absolutepth)

//extension name

const extname=path.extname('resume.doxc')
console.log("extname = ",extname)

if(extname == '.pdf'){
    console.log("ok")
}else{
    console.log("not suppoted")
}