
const express = require("express");
const routes = express.Router();

//express validation function import
const {check, body} = require('express-validator');

//controllers
const postController = require("../controller/postController");
const commentController = require("../controller/commentController");
const userController = require("../controller/userController");
//middelware
const userAuth = require("../auth/auth"); //middelware

//comments from the posts from controller
// Post routes
routes.get("/",userAuth.requireAuth, postController.homePosts);
routes.get("/showAPost/:id",userAuth.requireAuth, postController.showAPost);
routes.get("/deletePost/:id",userAuth.requireAuth, postController.deletePost);
routes.get("/editPost/:id",userAuth.requireAuth, postController.editPost);


routes.post("/updatePost/:id", userAuth.requireAuth,postController.updatePost);
routes.post("/createNewPost", userAuth.requireAuth,postController.createNewPost);
//comment route
routes.get("/deleteAComment/:commentID/:postID",userAuth.requireAuth, commentController.deleteComment);
routes.post("/createNewComment/:postID", userAuth.requireAuth, commentController.createNewComment);

//USER routes
routes.get('/user/signup-login',  userAuth.isSignupLoginEn, userController.renderSignupPage);
routes.post('/user/signup-login', userController.signup);
routes.post('/user/login', userController.login);
routes.get('/user/logout', userController.logout);

routes.get('/{*splat}', postController.notFoundPage);

//Export all routes to be used in app.js
module.exports = routes;