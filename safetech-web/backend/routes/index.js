import express from 'express'
import userSignUpController from '../controller/userSignUp.js';
import userSignInController from '../controller/userSignIn.js';
import userDetailsController from '../controller/userDetails.js';
import authToken from '../middleware/authToken.js';
import userLogout from '../controller/userLogout.js';
import AllUsers from '../controller/AllUsers.js';
import getUserDetails from '../controller/getUserDetails.js';
import AllEmergencies from '../controller/allEmergengies.js';
import getMessageUsers from '../controller/getMessageUsers.js';
import { sendMessage } from '../controller/messageController.js';
import YourMessages from '../controller/YourMessage.js';
import userEmergency from '../controller/UserEmergency.js';
import AllMedics from '../controller/AllMedics.js';
import getEmergency from '../controller/getEmergency.js';
import CountUnreadMessagesForAllUsers from '../controller/MessageCount.js';
import GetLastMessageForAllUsers from '../controller/getLastMessage.js';
import MapPointer from '../controller/MapPointer.js';
import GetPointers from '../controller/GetPointers.js';
import UpdatePointer from '../controller/UpdatePointer.js';
import DeletePointer from '../controller/DeletePointer.js';


const router = express.Router();



// Correct the route definition
router.post("/signUp", userSignUpController); // Pass the controller function
router.post("/signIn", userSignInController); // Pass the controller function
router.get("/user-details",authToken, userDetailsController); // Pass the controller function
router.get("/userLogout", userLogout); // Pass the controller function

//get all users from mobile app
router.get("/all-users", AllUsers); // Pass the controller function
router.get('/get-user-details/:userId', authToken,getUserDetails)

//get all emergencies
router.get("/all-emergencies", AllEmergencies); // Pass the controller function
router.get("/message-users",authToken, getMessageUsers); // Pass the controller function
router.post("/sendMessage/:id",authToken, sendMessage); // Pass the controller function
router.get("/messages",YourMessages); // Pass the controller function
router.get("/user-emerg/:userId",userEmergency); // Pass the controller function

//GET ALL MEDICS
router.get("/all-medics",AllMedics); // Pass the controller function

//get the live emergency
router.get("/getLiveEmergency/:id",getEmergency); // Pass the controller function

//get count
router.get("/messageCount",authToken,CountUnreadMessagesForAllUsers); // Pass the controller function
//get last message
router.get("/lastMessage",GetLastMessageForAllUsers); // Pass the controller function

//mark as raead
router.post("/addPointer",authToken, MapPointer ); // Pass the controller function

//get pointers
router.get("/getPointers",GetPointers); // Pass the controller function
router.put("/editPointer/:id",UpdatePointer); // Pass the controller function
router.delete("/deletePointer/:id",DeletePointer); // Pass the controller function

//allUnread
router.get('/allUnread',CountUnreadMessagesForAllUsers)













//get medoprofile









export default router;