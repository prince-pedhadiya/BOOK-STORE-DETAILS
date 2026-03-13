const multer = require('multer')

const storage = multer.diskStorage({
    destination:(req,file,cb) =>{
        cb(null, "uploads")
    },
    filename:(req,file,cb) =>{
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName)
    }
})

const uploads = multer({
    storage: storage,
    limits:{
        fileSize : 10* 1024 * 1024  // 10mb
    }
})

module.exports = uploads