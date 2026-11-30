import nodemailer from "nodemailer";
import { configDotenv } from "dotenv";

configDotenv();

const transporter = nodemailer.createTransport({

    host: "smtp.gmail.com",
    port:process.env.EMAIL_PORT,
    secure: false,

    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

}) 

/*🌟 Verificacion del transporte */

try{

    if(await transporter.verify()){

        console.log("🥳El transporte funciona a la perfeccion.");

    }
}catch(e){

    console.error(`Hubo un error al en la verificacion del transport email: ${e}`);

}finally{

    console.log("🧐Finalizacion de la verificacion.");

}