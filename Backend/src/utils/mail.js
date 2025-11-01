import Mailgen  from "mailgen";
import nodemailer from "nodemailer"

const sendEmail =async (options) =>{
    const mailGenarator =new Mailgen({
        theme:"default",
        product :{
            name:"Task Manager",
            link:"https://taskmanagelink.com",
        },
    });
    const emailTextual=mailGenarator.generatePlaintext(options.mailgenContent);
    
    const emailHtml=mailGenarator.generate(options.mailgenContent);

    const transporter=nodemailer.createTransport({
        host:process.env.MAILTRAP_SMTP_HOST,
        port:process.env.MAILTRAP_SMTP_PORT,
        auth:{
            user:process.env.MAILTRAP_SMTP_USER,
            pass:process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail={
        from:"mail.taskmanager@example.com",
        to:options.email,
        subject:options.subject,
        text:emailTextual,
        html:emailHtml
    }

    try{
        await transporter.sendMail(mail)
    }
    catch(error){
        console.error("Email service failed silently ,make sure that you have provided your MAILTRAP credentials in .env");
        console.error("Error ",error);
    }
}

const emailVerificationMailgenContent =(username,verificationUrl) =>{
    return {
        body:{
            name:username,
            intro:"Welcome to our App! we're excited to have you on board",
            action:{
                instructions:"To verify your email please clickon the following button ",
                button :{
                    color :"#22BC66",
                    text: "verify your email",
                    link:verificationUrl
                },

            },
            outro:"Need help or have question ? just reply to this email ,we'd love to help."
        },
    };
}

const forgotPasswordMailgenContent =(username,passwordResetUrl) =>{
    return {
        body:{
            name:username,
            intro:"We got a request to change your password of your account",
            action:{
                instructions:"To reset the password click on the following button or link",
                button :{
                    color :"#22BC66",
                    text: "Reset Password",
                    link:passwordResetUrl
                },

            },
            outro:"Need help or have question ? just reply to this email ,we'd love to help."
        },
    };
};

export{emailVerificationMailgenContent,forgotPasswordMailgenContent,sendEmail};