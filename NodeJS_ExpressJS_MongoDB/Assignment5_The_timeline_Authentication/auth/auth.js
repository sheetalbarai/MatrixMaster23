
const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
    const token = req.cookies.userToken;

    //check json exists and is verified
    if(token){
        jwt.verify(token,"KEYYYY", (err,decodecToken) =>{
            if(err) {
                console.log(err);
                res.redirect('/user/signup-login');
            } else {
                console.log(decodecToken);
                res.locals.currentUser = {firstName: decodecToken.firstName};
                next();
            }
        })
    }
    else {
         res.redirect('/user/signup-login');
    }
    
}

// //Check current user 
// const checkUser = async (req, res, next) => {
//     const token = req.cookies.userToken;
//     if(token){
//         jwt.verify(token,"KEYYYY", (err,decodecToken) =>{
//             if(err) {
//                 console.log(err.message);
//                 res.locals.user = null;
//                 next();
//             } else {
//                 console.log(decodecToken);
//                 let user = userModel.findById(decodecToken.id);
//                 res.locals.user = user;
//                 next();
//             }
//         })
//     }
//     else {
//         console.log(err.message);
//         res.locals.user = null;
//         next();
//     }
// }


//How to know if user is already logged in 
//with the JWT userToken
const  isLoggedIn = (req, res, next) => {
    //if the userToken is present ..user is already logged in 
    //else - user is not logged in
    console.log(req.cookies.userToken); 
    if(req.cookies.userToken) {
        next();
    } else {
        res.redirect('/user/signup-login');
    }  
}

const isSignupLoginEn = (req, res, next) => {
    if(!req.cookies.userToken){
        next();
    } else {
        res.redirect('/');
    }
}
module.exports = {
    isLoggedIn,
    requireAuth,
    isSignupLoginEn
}