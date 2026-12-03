import express from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import { VerificarCorreo, VerificarExistenciaCodigo, Save_Code } from '../models/recuperacion_models.ts';
import CreateCode from '../utils/recuperacionCode.ts';
import { SendMessage } from '../utils/mailer.ts';

configDotenv();

const app = express();

app.use(cors());
app.use(express.json());


app.post("/solicitarCodigo", async (req, res) => {

    try{

        const correo = req.body;

        const verificar_correo = await VerificarCorreo(correo);

        if(!verificar_correo){

            console.log("No hubo ninguna coincidencia con el correo: " , correo);
        
        } else{

            console.log("🥳 El correo fue encontrado en la BD.");

            console.log("Creando y mandando tu codigo ...");

            const crear_code = await CreateCode(correo);

            if(!crear_code){

                console.log("❌ No se pudo crear el codigo");
            } else{

                console.log("creando codigo en la ruta ...");

                const verificarCodeExist = await VerificarExistenciaCodigo(verificar_correo.resultado.id_usuario, crear_code.numeros);

                if(verificarCodeExist === false){

                    console.log("Ya se encuentra un codigo igual en la BD");

                } else if ( verificarCodeExist === true){

                    console.log("🥳Guardando el codigo en la BD");

                    await Save_Code(verificar_correo.resultado.id_usuario, crear_code.numeros);

                    console.log("🥳Enviando el correo ...");

                    await SendMessage(correo, verificar_correo.resultado.nombre, crear_code.numeros);

                    console.log("🥳 Se envio el correo.");
                }
            }

            
        }

        
    }catch(e){

        console.error(`Hubo un error en la ruta para solicitar el codigo: ${e}`);

    } finally {

        console.log("Finalizacion de la ruta solicitar codigo");
    }
})