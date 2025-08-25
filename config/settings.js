module.exports = {
  dms: {
    endpoint: "http://localhost:3001/api/documents", 
    auth: {
      username: "CLIENT_DMS_USER",  
      password: "CLIENT_DMS_PASS",  
    },
    format: "json", 
  },

  maximo: {
    endpoint: "http://localhost:3002/maxrest/rest/os/MXASSET", 
    auth: {
      username: "CLIENT_MAXIMO_USER",
      password: "CLIENT_MAXIMO_PASS",
    },
  },
};
