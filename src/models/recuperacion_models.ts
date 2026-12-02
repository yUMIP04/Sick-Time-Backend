import { configDotenv } from 'dotenv';
import pool from "../config/connect_SQL.ts"

configDotenv();

/*🌟 Correo existente */

async function VerificarCorreo(correo:string) {

    try{

        const consulta = await pool.query('SELECT nombre, apellidos, correo FROM usuarios WHERE correo = $1 ',[correo]); 

        if(consulta.rows.length > 0){

            console.log(`Se encontro una coincidencia: ${consulta.rows[0].correo}`);

            return consulta.rows[0];

        } else {

            return false;

        }

    }catch(e){

        console.error(`❌ Hubo un error al buscar el correo en la BD: ${e}`);
        throw e;

    }finally{
        
        console.log("Termino el proceso para buscar el correo en la BD");
    }
    
}

await VerificarCorreo("kotonoha459@gmail.com");

export {VerificarCorreo};

/*🌟 Verificar existencia del codigo */

async function VerificarExistenciaCodigo(id_usuario:number, codigo:string) {

    try{

        const consulta = await pool.query('SELECT codigo, usado, id_usuario FROM codigos_recuperacion WHERE id_usuario = $1 AND codigo = $2 AND usado = FALSE AND expira_en > NOW()', [id_usuario, codigo]);

        if(consulta.rows.length === 0){

            console.log("El codigo es invalido o usado.");

            return false;

        } else{

            return true;
        }

    }catch(e){

        console.log(`❌ Hubo un error al verificar existencia del codigo: ${e}`);
        throw e;

    }finally{

        console.log("Se termino la verificacion del codigo");

    }
}

export {VerificarExistenciaCodigo};


/*🌟 Guardar el codigo */

async function Save_Code(id_usuario:number, codigo:string) {

    try{

        const consulta_eliminarCodigo = await pool.query("UPDATE codigos_recuperacion SET usado = TRUE WHERE id_usuario = $1 AND usado=FALSE", [id_usuario]);
        const consulta = await pool.query("INSERT INTO codigos_recuperacion (id_usuario, codigo, expira_en) VALUES($1, $2, NOW() + INTERVAL '15 minutes' ) RETURNING * ", [id_usuario, codigo]);

            if(consulta){

                console.log("Guardando codigo nuevo que haya pedido el usuario");

                if(consulta_eliminarCodigo){

                    console.log("Todos los codigos han pasado a 'TRUE' ");
                }

                 return consulta.rows[0];
            }
       

    }catch(e){

        console.error(`Hubo un error al Guardar el codigo en la BD: ${e}`);

        throw e;

    }finally {

        console.log("La funcion guardar codigo a terminado");
    }
}

export {Save_Code};

/*🌟 Actualizar el codigo */

async function Actualizar_Codigo(id_usuario:number, codigo:string) {

    try{

        const consulta = await pool.query("UPDATE codigos_recuperacion SET usado = TRUE WHERE id_usuario = $1 AND codigo = $2 ", [id_usuario, codigo]);

        if(consulta.rowCount && consulta.rowCount > 0){

            console.log(`El codigo ${codigo} fue quemado y no se puede utilizar mas`);

            return true;
        
        } else{

            console.log(`Hubo un error con el codigo: ${codigo}`);

            return false;
        }

    }catch(e){

        console.error(`Hubo un error al usar la funcion 'Actualizar Codigo': ${e}`);
        throw e;

    }finally{

        console.log("Final de la ejecucion de Acutualizar codigo");
    }
    
}

export {Actualizar_Codigo};