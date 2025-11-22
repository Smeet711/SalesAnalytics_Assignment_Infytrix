import dotenv from "dotenv";
dotenv.config();
import connectDB from "../config/db.js";
import Shoe from "../models/Shoe.js";
import SaleRecord from "../models/SaleRecord.js";

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/brand_sales_db";

async function seed() {
  await connectDB(MONGO_URI);

  // sample shoes names and their other details
  const shoes = [
    { shoeName: "Air Max Pro", brand: "Nike", category: "Running" },
    { shoeName: "Ultra Boost Elite", brand: "Adidas", category: "Running" },
    { shoeName: "Velocity Runner", brand: "Puma", category: "Sports" },
    { shoeName: "CloudWalk Comfort", brand: "Skechers", category: "Casual" },
    { shoeName: "Sprint Master", brand: "Reebok", category: "Running" },
  ];

  // upsert shoes
  await Promise.all(
    shoes.map(async (s) => {
      await Shoe.updateOne({ shoeName: s.shoeName }, s, { upsert: true });
    })
  );

  // Remove old sale records (for testing)
  await SaleRecord.deleteMany({});

  // create 30 days data (last 30 days)
  const days = 31;
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const day = new Date();
    day.setDate(today.getDate() - i);

    // for each shoe create a record
    for (const s of shoes) {
      const sales = Math.floor(Math.random() * (1500 - 600) + 600) * 10;
      const adCost = Math.floor(Math.random() * (300 - 80) + 80);
      const impressions = Math.floor(Math.random() * (25000 - 15000) + 15000);
      const clicks = Math.floor(Math.random() * (2000 - 400) + 400);

      await SaleRecord.create({
        shoeName: s.shoeName, // <-- pass only the string
        date: new Date(day.toDateString()), // normalize to midnight
        sales,
        adCost,
        impressions,
        clicks,
      });
    }
  }

  console.log("Seed completed");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
