import { Router } from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import { VerificarCorreo, Save_Code } from '../models/recuperacion_models.ts';
import {CreateCode, ComparerCode,  UpdatePass} from '../utils/recuperacionCode.ts';
import { SendMessage } from '../utils/mailer.ts';

configDotenv();

const router = Router();

router.use(cors());



 router.post("/api/solicitarCodigo", async (req, res) => {

    try{

        const {correo} = req.body;

        const verificar_correo = await VerificarCorreo(correo);

        if(!verificar_correo){

            console.log("No hubo ninguna coincidencia con el correo: " , correo);

            return res.status(401).json({ 
                mensaje: "El correo no se encuentra en la BD." 
            });
        
        } else{
            

            console.log("🥳 El correo fue encontrado en la BD.");

            console.log("Creando y mandando tu codigo ...");

            const crear_code = await CreateCode(correo);

            if(!crear_code){

                console.log("❌ No se pudo crear el codigo");
            } else{

                console.log("creando codigo en la ruta ...");

                await Save_Code(verificar_correo.id_usuario, crear_code.numeros);

                await SendMessage(correo, verificar_correo.nombre, crear_code.numeros);

                

                return res.status(200).json({ 
                    mensajeExito: "Se envio el correo revisar tu bandeja" 
                });
            }

            
        }

    }catch(e){

        console.error(`Hubo un error en la ruta para solicitar el codigo: ${e}`);

        res.status(500).json({
                        mensajeError: "No se envio el correo"
                    });


    } finally {

        console.log("Finalizacion de la ruta solicitar codigo");
    }
})

/*🌟 VERIFICACION/VALIDACION DEL TOKEN DEL CORREO */

router.post("/api/verificarToken", async (req, res) => {

    try{
        const {token} = req.body;

        console.log("🗣️ comparando Token ...");
        await ComparerCode(token);


        return res.status(200).json({
            mensajeExito: "Se encontro una coincidencia"
        });

    }catch(e){

        console.error(`❌Hubo un error al verificar el token: ${e}`);

        return res.status(500).json({
            mensajeError: "Hubo un error al verificar el token",
            error: e
        });

    } finally {

        console.log("Finalizo la tarea de verificar token");
    }

});

/*🌟CAMBIO DE CONTRASEÑA */

router.put("/api/CambioContrasena", async (req, res) => {
    
    try{

        const {correo, pass_new} = req.body;

        const passUpdate = await UpdatePass(correo, pass_new);

        if(passUpdate){

            console.log("🗣️ Haciendo el cambio de contraseña...");

            return res.status(201).json({
                MensajeExito: "Se hizo el cambio de contraseña exitoso",
                pass : passUpdate.valueOf(),
                correo_user: correo
            });
        }

    }catch(e){

        console.error(`❌ Hubo un error con la API para cambio de contraseña: ${e}`);

        return res.status(500).json({
            MensajeError: "Hubo un error al cambiar la contraseña",
            error: e
        });

    }finally{

        console.log("🌟 Finalizacion de la API para el cambio de contraseña.");

    }
})

export default router;