const backendDomain = "http://localhost:8080";

const SummaryApi = {
  signUp: {
    url: `${backendDomain}/api/signUp`,
    method: "post",
  },
  signIn: {
    url: `${backendDomain}/api/signIn`,
    method: "post",
  },
  current_user: {
    url: `${backendDomain}/api/user-details`,
    method: "get",
  },
  logout_user: {
    url: `${backendDomain}/api/userLogout`,
    method: "get",
  },
  AllUsers: {
    url: `${backendDomain}/api/all-users`,
    method: "get",
  },
  getUserDetails: {
    url: `${backendDomain}/api/get-user-details`,
    method: "get",
  },
  AllEmergencies: {
    url: `${backendDomain}/api/all-emergencies`,
    method: "get",
  },
  getMedicalProfile: {
    url: `${backendDomain}/api/medprofile`,
    method: "get",
  },
  getMessUsers: {
    url: `${backendDomain}/api/message-users`,
    method: "get",
  },
  UserMessages: {
    url: `${backendDomain}/api/messages`,
    method: "get",
  },
  UserEmergency: {
    url: `${backendDomain}/api/user-emerg`,
    method: "get",
  },
  AllMedics: {
    url: `${backendDomain}/api/all-medics`,
    method: "get",
  },
   SendMessage: {
    url: `${backendDomain}/api/sendMessage`,
    method: "post",
  },
   GetLiveEmerg: {
    url: `${backendDomain}/api/getLiveEmergency`,
    method: "get",
  },
     MessageCount: {
    url: `${backendDomain}/api/messageCount`,
    method: "get",
  },
    LastMessage: {
    url: `${backendDomain}/api/lastMessage`,
    method: "get",
  },
   MarkRead: {
    url: `${backendDomain}/api/markAsread`,
    method: "post",
  },
    AddPointer: {
    url: `${backendDomain}/api/addPointer`,
    method: "post",
  },
    GetPointer: {
    url: `${backendDomain}/api/getPointers`,
        method: "get",

  },
    EditPointer: {
    url: `${backendDomain}/api/editPointer`,
        method: "post",

  },
  DeletePointer: {
    url: `${backendDomain}/api/deletePointer`,
        method: "delete",

  },

    GetAllUnread: {
    url: `${backendDomain}/api/allUnread`,
        method: "get",

  },

};




export default SummaryApi;
