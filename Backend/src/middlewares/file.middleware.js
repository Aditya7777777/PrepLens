import multer from 'multer'

const upload = multer({
    storage:multer.memoryStorage(),//for temporary storing the pdf file 
    limits:{
        fileSize:3*1024*1024//Maximum file size allowed 3 MB
    }
})

export default upload;

