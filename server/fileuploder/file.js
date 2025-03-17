// const cloudinary = require('cloudinary').v2;
// const fs = require('fs'); // Required to delete local files after upload
// const dotenv = require("dotenv")
// dotenv.config({path:"./Config/config.env"})


// cloudinary.config({ 
//     cloud_name: process.env.CLOUD_NAME, 
//     api_key: process.env.API_KEY, 
//     api_secret: process.env.API_SECRET
// });



// exports.SendFile = async (req, res) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({ message: "No file uploaded" });
//         }

//         console.log("Uploading file:", req.file.path);

//         const uploadResult = await cloudinary.uploader.upload
//         (req.file.path, {
//             folder: 'uploads',
//             public_id: `chatapp_${Date.now()}`, 
//         });

//         // Delete file from local storage after uploading
//         fs.unlinkSync(req.file.path);

//         // const file = new File({file:uploadResult.secure_url})
//         // const savefile = await file.save()

//         const optimizeUrl = cloudinary.url(uploadResult.public_id, {
//             fetch_format: 'auto',
//             quality: 'auto'
//         });
        
//         console.log(optimizeUrl);
        
//         // Transform the image: auto-crop to square aspect_ratio
//         const autoCropUrl = cloudinary.url(uploadResult.public_id, {
//             crop: 'auto',
//             gravity: 'auto',
//             width: 500,
//             height: 500,
//         });

//      console.log(autoCropUrl);
     

//      res.json({
//         message: "File uploaded successfully",
//         original_url: uploadResult.secure_url,
//         optimized_url: optimizeUrl,
//         cropped_url: autoCropUrl,
//         file: savefile
//     });

//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Error uploading file" });
//     }
// };
