import cloudinary from "cloudinary";

export const uploadAssetsToCloudinary = async (user, file) => {
        const result = await cloudinary.v2.uploader.upload(file.path, {
            folder: "lms",
            height: 250,
            width: 250,
            crop: "fill",
            gravity: "faces",
        });

        if (result) {
            if (user.avatar) {
                user.avatar.public_id = result.public_id;
                user.avatar.secure_url = result.secure_url;
            }
        }
    }