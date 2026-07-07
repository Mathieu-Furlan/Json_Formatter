import { argv } from 'node:process';
import { open } from 'node:fs/promises';

let buffer = new Buffer.alloc(1024);

async function parseJson(){
    let filehandle;
    try{
        filehandle = await open(`${argv[2]}`, 'r');
        await filehandle.read(buffer);
        let stringRep = buffer.toString().replace(/\0/g, '');   // replace \u0000 null characters
        const fileContents = JSON.parse(stringRep);
        const res = JSON.stringify(fileContents, null, '\t');
        console.log(res);
    }catch(err){
        if(argv[2] === null){
            console.error('error: please provide a JSON file path');
        }
        else if(err.code === 'ENOENT'){
            console.error('error: could not read file: ' + `${argv[2]}`);
        }
        else console.error('error: invalid JSON in file: ' + `${argv[2]}`);
        process.exit(1);
    }finally{
        await filehandle?.close();
    }
}
parseJson();