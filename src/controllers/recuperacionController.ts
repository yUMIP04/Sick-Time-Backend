import { Router } from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import { VerificarCorreo, Save_Code } from '../models/recuperacion_models.ts';
import CreateCode from '../utils/recuperacionCode.ts';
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

                localStorage.setItem("id_usuario", JSON.stringify(verificar_correo.id_usuario));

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

router.post("/api/verificarToken", (req, res) => {

    try{
        const {token} = req.body;

        
    }catch(e){

        console.error(`❌Hubo un error al verificar el token: ${e}`);

        return res.status(500).json({
            mensajeError: "Hubo un error al verificar el token",
            error: e
        });

    } finally {

        console.log("Finalizo la tarea de verificar token");
        return res.status(200).json({
            mensaje:"Finalizo la tarea de verificar token"
        })
    }

})

export default router;