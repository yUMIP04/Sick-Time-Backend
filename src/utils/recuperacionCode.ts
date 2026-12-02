import { randomInt, createHash } from "node:crypto";

async function CreateCode(correo:string) {

    try{

        if(correo.length > 0){

            const numeros = randomInt(100000,200000).toString();

            const hasheo = createHash('sha256').update(numeros).digest('hex');

            
        }

    }catch(e){

        console.error(`❌Hubo un error al crear el codigo de verificacion: ${e}`);
        throw e;

    } finally {

        console.log("Finalizacion de la creacion del codigo de verificacion");
    }
    
}

await CreateCode("kotonoha459@gmail.com")