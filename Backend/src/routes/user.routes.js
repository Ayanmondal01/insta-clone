const express = require("express")
const userRouter = express.Router()
const userController = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")

userRouter.post("/follow/:username", identifyUser, userController.followUserController )

userRouter.get("/follow/:username", identifyUser, userController.getFollowUserController )

userRouter.post("/follow/accept/:username", identifyUser, userController.acceptFollowUserController )

userRouter.post("/follow/reject/:username", identifyUser, userController.rejectFollowUserController )

userRouter.post("/unfollow/:username", identifyUser, userController.unfollowUserController)

module.exports = userRouter