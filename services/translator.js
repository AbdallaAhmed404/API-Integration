
function translateToMaximo(dmsDoc) {
  return {
    asset: {
      assetnum: dmsDoc.docId,            
      description: dmsDoc.title,         
      location: dmsDoc.department,       
      status: "ACTIVE",                 
    },
  };
}

module.exports = { translateToMaximo };
