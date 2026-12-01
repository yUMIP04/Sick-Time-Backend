import nodemailer from "nodemailer";
import { configDotenv } from "dotenv";

configDotenv();

const transporter = nodemailer.createTransport({

    host: "smtp.gmail.com",
    port:Number(process.env.EMAIL_PORT),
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

/*🌟 Funcion para enviar mensaje */

async function SendMessage(correo:string, nombre_user:string, codigo:string) {

    try{

        const message = await transporter.sendMail({
            from:` "Equipo Sick-Time" ${process.env.EMAIL_USER} `,
            to: `${correo}`,
            subject: "Recuperacion de Contraseña",
            text: `Hola ${nombre_user}`,
            html: `<h1>¡Hola ${nombre_user}! tu codigo para restablecer tu contraseña aqui se encuentra: ${codigo} </h1>`

        });

        return message;

    }catch(e){

        console.error(`Hubo un error al enviar el mensaje para el correo ${correo}: ${e}`);

        throw e;

    } finally {

        console.log("Finalizacion del envio del mensaje");
    }
    
}

await SendMessage("laneyvictoria544@gmail.com", "Luna", "12345");