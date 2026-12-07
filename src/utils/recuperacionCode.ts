import { randomInt, createHash } from "node:crypto";
import pool from "../config/connect_SQL.ts";

export default async function CreateCode(correo:string) {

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

/*🌟Comprar Codigos */

async function ComparerCode(id_usuario: number, codigo:any) {

    try{

        const codigo_hash = createHash('sha256').update(codigo).digest('hex');

        const consulta = await pool.query("SELECT id_usuario codigo FROM codigos_recuperacion WHERE id_usuario = $1 AND codigo = $2",[id_usuario, codigo_hash]);

        const resultado = consulta.rows[0];

        console.log("🥳 Se compararon correctamente los codigos.");

        return resultado;

    }catch(e){

        console.error(`❌Hubo un error al comprar los codigos: ${e}.`);
        throw e;

    }finally{

        console.log("🌟 Finalizo la tarea de comprar codigo.");

    }
}