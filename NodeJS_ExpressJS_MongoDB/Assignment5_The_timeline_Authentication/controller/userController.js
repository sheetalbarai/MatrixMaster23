
const userModel = require ('../models/userModel');
//const postModel = require ('../models/postModel');

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//function HANDLE errors
const handleErrors = (err) =>{
    console.log(err.message, err.code);
    let errors = {email: "", password:"", firstName:"", lastName:""};

    if(err.message === 'incorrect email') {
        errors.email = 'email is not registered';
    }
    if(err.message === 'incorrect password') {
        errors.password = 'Incorrect password';
    }

    //Duplicate errors
    if(err.code === 11000){
        errors.email = "Email is already registered";
        return errors;
    }

    //vaidation errors //err objects destrcuturing
    if(err.message.includes('user validation failed')){
        Object.values(err.errors).forEach(({properties}) => {
            errors[properties.path] = properties.message;
        }) 
    }
    return errors;
}

//createToken
const maxAge = 3*24*60*60; //in seconds (in cookie its in ms)
const createToken = (id) => {

    return jwt.sign({id},'SECRET_KEY',{expiresIn:maxAge});
}



const renderSignupPage = (req, res) => {
    res.render('signupLogin',{
        ttl: 'Signup Login Page',
        result:null,
        loginError: null,
        registerError:null});
}

//Signup
const signup = async (req, res) => {

    const{firstName, lastName, email, password, confirmPassword} = req.body || {};

    //field empty check
    if(email === "" || password === "" || firstName ==="" || lastName === "" || confirmPassword === ""){
        return res.status(400).render('signupLogin', {
            ttl: "Signup Login Page",
            result: null,
            loginError: null,
            registerError:"Some of the fields are empty. Fill all the details"});
    }
    //passwords match check
    if(password !== confirmPassword){
        return res.status(400).render('signupLogin', {
            ttl: "Signup Login Page",
            result:null,
            loginError: null,
            registerError:"Passwords do not match"});
    }
    
    //bcrypt/hash the password 
    let hashedPwd = await bcrypt.hashSync(req.body.password, 10);
        
    let userData = {
        ...req.body,
        password: hashedPwd
    };
   
    try{
        const user = await userModel.create(userData);
        //const idToken = createToken(user._id);
        //res.cookie('idToken', idToken, {httpOnly: true, maxAge: maxAge*1000});

        res.status(201).render('signupLogin', {
                    ttl: 'Signup Login Page',
                    result: 'User is sucessfully signed up. Please login now..',
                    loginError: null,
                    registerError:null
                })
    }
    catch(err) {
        const code = err.code === 11000 ? 409 :400;
        const errors = handleErrors(err);

        return res.status(code).render('signupLogin', {
            ttl: "Signup Login Page",
            result:null,
            loginError: null,
            registerError: {errors}});
    }
}

//Login
const login = async (req, res) => {

    const{email, password} = req.body;

    //check if the inputs fields are not empty
    if(email === "" || password === ""){
        return res.status(400).render('signupLogin', {
                ttl: "Signup Login Page",
                result:null,
                loginError: "Please fill all the details",
                registerError:null});
    }

    //console.log(req.body);
    //First check if user exists , if not signup 
    let existsUser = await userModel.findOne({email: email});
    
    if(existsUser){
        let isCorrectPwd = await bcrypt.compareSync(password,  existsUser.password);
        if(isCorrectPwd) {
            console.log(existsUser);
            // user can go to homepage
            //JWT create token and set the cookie.
            let userToken = await jwt.sign({firstName: existsUser.firstName}, "KEYYYY",{expiresIn:"30m"});
            // Send the token to res
            res.cookie('userToken',userToken);
            res.redirect("/");

        } else {
            console.log ("Password not correct");
            return res.status(400).render('signupLogin', {
                ttl: "Signup Login Page",
                result:null,
                loginError: "Incorrect Password..Try again",
                registerError:null});
        }
    } else {
        console.log ("User is not existing , Please Signup/Register");
        return res.status(400).render('signupLogin', {
                ttl: "Signup Login Page",
                result:null,
                loginError: "User is not registered, Please Signup/Register",
                registerError:null});
    }


    //Second check if the password is correct  else error msg
}

//logout
const logout = (req, res) => {
    res.clearCookie("userToken","", {maxAge: 1});
    res.redirect("/user/signup-login");
}


//delete

//update

module.exports = {
    signup,
    renderSignupPage,
    login,
    logout

}