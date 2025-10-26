import { connectDB } from "../db/connectDB";
import Product from "../models/product.model";

export async function GET(request: Request) {
  await connectDB();

  try {
    const products = await Product.find({}).sort({ createdAt: -1 });

    return Response.json({ products }, { status: 200 });
  } catch (error: unknown) {
    console.log("Error in fetching products");

    const message = error instanceof Error ? error.message : String(error);

    return Response.json({ message }, { status: 400 });
  }
}
