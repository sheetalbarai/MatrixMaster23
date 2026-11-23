
//Env variables
process.loadEnvFile();

// get the express package
const express = require('express');
const cookieParser = require('cookie-parser');


const app = express();
//Port number
const port = 3000;

//importing routes
const routes = require('./config/routes');

//EJS engine setup
app.set('view engine','ejs');

//cookie parser
app.use(cookieParser());

//static files css images are stored in public folder and 
//we are telling express to use public folder as static folder
app.use(express.static('public'));

//form inputs to be encoded /express 
app.use(express.urlencoded({extended: true}));
app.use(express.json());

//using 'routes
app.use('/',routes);


//Connect to the database and then start listening to app/server after that 
async function startApp() {
    try {
        await require('./config/database');
        console.log('Database is connected');
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (err) {
        console.error('Failed to connect to the database; app was not started.', err);
        process.exitCode = 1;
    }
}
startApp();

// COOKIES (js access => document.cookie)
// app.get('/set-cookies', (req,res) => {
//    res.setHeader("Set-Cookies", 'newUser=true' );
///////////////  res.cookie("newUser", false,{maxAge:1000*60*60*24, secure:true, httpOnly:true}); //1day
///////////////  res.cookie("isEmployee", true,{});
//    res.send('you got the cookies!')
//})
//
// app.get('/read-cookies', (req,res) =>{
// const cookies= req.cookies;
// console.log(cookies);
// res.json(cookies); 
//})

