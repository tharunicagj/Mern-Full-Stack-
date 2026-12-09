import cloudinary from "./config/cloudinary.js";

console.log("Testing direct Cloudinary upload...");

let exitCode = 0;

try {
    const result = await cloudinary.uploader.upload(
        "https://res.cloudinary.com/demo/image/upload/sample.jpg",
        {
            folder: "student-image",
            resource_type: "image"
        }
    );

    console.log("UPLOAD SUCCESSFUL!");
    console.log("Image URL:", result.secure_url);
    console.log("Public ID:", result.public_id);

} catch (error) {
    console.log("UPLOAD FAILED!");
    console.log("Message:", error.message);
    console.log("HTTP Code:", error.http_code);
    exitCode = 1;
}

await new Promise((resolve) => process.stdout.write("", resolve));
process.exit(exitCode);
