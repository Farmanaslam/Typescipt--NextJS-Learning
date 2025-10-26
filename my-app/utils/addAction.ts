"use server";

import { connectDB } from "@/app/api/db/connectDB";
import { v2 as cloudinary } from "cloudinary";
import type { UploadApiResponse } from "cloudinary";
import Product from "@/app/api/models/product.model";

export async function addAction(formData: FormData) {
  try {
    const image = formData.get("image") as File;
    const name = formData.get("name");
    const price = formData.get("price");
    const link = formData.get("link");
    const description = formData.get("description");

    if (!image || !name || !price || !link || !description) {
      console.log("All fields are required.");

      return {
        error: "All fields are required.",
      };
    }

    await connectDB();
    // Image processes
    const arrayBuffer = await image.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);
    const imageResponse = await new Promise<UploadApiResponse>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              resource_type: "auto",
              folder: "watches",
            },
            (error, result) => {
              if (error) {
                return reject(error);
              }
              if (!result) {
                return reject(new Error("No result from Cloudinary upload"));
              }
              return resolve(result as UploadApiResponse);
            }
          )
          .end(buffer);
      }
    );

    console.log("Image response: ", imageResponse);
    console.log("Image response: ", imageResponse);

    // Store in DB

    await Product.create({
      image: imageResponse.secure_url,
      name,
      price,
      link,
      description,
    });

    return {
      success: "Product added successfully",
    };
  } catch (error: unknown) {
    console.error("addAction error:", error);
    return {
      error: "Something went wrong.",
    };
  }
}
