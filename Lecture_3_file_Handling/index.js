import {readFile,writeFile,appendFile,mkdir} from 'fs/promises'

//Read file

const read_file = async(fileName)=>{
    const data = await readFile(fileName,'utf-8')
    console.log(data);
};
// read_file('sample.txt')

//create file

const create_file= async (fileName,content)=>{
    await writeFile(fileName,content)
    console.log("file created sucessfully ..!")
};
// create_file("ai.py",'this is string file')
// create_file("ai.jsx",'this is react file')

//add content two file

const apeend_file= async (fileName,content)=>{
    await appendFile(fileName,content)
    console.log("extra content added sucessfully..!")
};
// apeend_file('ai.jsx', " this is extra content")

// create folder-directory

const create_dir= async (dir)=>{
    await mkdir(dir,{recursive:true})
};
// create_dir('src/components/java')
create_dir('src/py')