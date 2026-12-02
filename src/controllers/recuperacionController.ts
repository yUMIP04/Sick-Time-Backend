import express from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import { VerificarCorreo } from '../models/recuperacion_models';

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

            console.log("🥳 El correo fue eoncontrado en la BD.");

            console.log("Creando y mandando tu codigo ...");

            
        }

        
    }catch(e){

        console.error(`Hubo un error en la ruta para solicitar el codigo: ${e}`);

    } finally {

        console.log("Finalizacion de la ruta solicitar codigo");
    }
})