import { randomInt, createHash } from "node:crypto";
import pool from "../config/connect_SQL.ts";

async function CreateCode(correo:string) {

    try{

        if(correo.length > 0){

            const numeros = randomInt(100000, 1000000).toString();

            const hasheo = createHash('sha256').update(numeros).digest('hex');

            return {numeros, hasheo};
            
        }

    }catch(e){

        console.error(`❌Hubo un error al crear el codigo de verificacion: ${e}`);
        throw e;

    } finally {

        console.log("Finalizacion de la creacion del codigo de verificacion");
    }
    
};

export {CreateCode};

/*🌟Comprar Codigos */

async function ComparerCode( codigo:any) {

    try{

        const codigo_hash = createHash('sha256').update(codigo).digest('hex');

        const consulta = await pool.query("SELECT id_usuario, codigo FROM codigos_recuperacion WHERE codigo = $1",[ codigo_hash]);

        const resultado = consulta.rows[0];

        console.log("🥳 Se compararon correctamente los codigos.");

        return resultado;

    }catch(e){

        console.error(`❌Hubo un error al comprar los codigos: ${e}.`);
        throw e;

    }finally{

        console.log("🌟 Finalizo la tarea de comparar codigo.");

    }
}
export {ComparerCode};

/*🌟 CAMBIO DE CONTRASEÑA */

async function UpdatePass(correo:string, pass: string) {

    try{

        const consulta = await pool.query("");

    }catch(e){

        console.error(`Hubo un error al cambiar la contraseña: ${e}`);
        throw e;

    }finally{

        console.log("🌟Termino el proceso de cambio de password.");
    }
    
}