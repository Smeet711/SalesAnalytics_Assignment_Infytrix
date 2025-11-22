import SaleRecord from "../models/SaleRecord.js";
import Shoe from "../models/Shoe.js";
import { ok, error } from "../utils/formatResponse.js";

function parseDateRange(start, end) {
  let startDate = start ? new Date(start) : null;
  let endDate = end ? new Date(end) : null;

  if (endDate) {
    // make endDate inclusive to end of day
    endDate.setHours(23, 59, 59, 999);
  }

  return { startDate, endDate };
}

/**
 * Get list of shoes from db
 */
export const getShoes = async (req, res) => {
  try {
    const shoes = await Shoe.find({}, { _id: 0, shoeName: 1 }) // dont include _id and include only shoename in the results res.
      .sort({ shoeName: 1 }) // sorting in ascending order
      .lean();

    return ok(res, shoes);
  } catch (err) {
    console.error(err);
    return error(res, "Failed to fetch shoes");
  }
};

/**
 * Summary totals of the dffent fields
 */
export const getSummary = async (req, res) => {
  try {
    const { start, end } = req.query; // query parameter
    const { startDate, endDate } = parseDateRange(start, end); //  converting strings to JS date obj

    // dynamic db match filter
    const match = {};
    if (startDate) match.date = { $gte: startDate };
    if (endDate)
      match.date = match.date
        ? { ...match.date, $lte: endDate }
        : { $lte: endDate };

    // db aggregation pipeline operation
    const agg = [
      { $match: match }, // filter docs based on date range get all the data of that date range
      {
        $group: {
          _id: null, // group all sales record togerther not individual in a single group
          totalSales: { $sum: "$sales" },
          totalAdCost: { $sum: "$adCost" },
          totalImpressions: { $sum: "$impressions" },
          totalClicks: { $sum: "$clicks" },
        },
      },
      // return only things needed not _id that why i used this Projtn
      {
        $project: {
          _id: 0,
          totalSales: 1,
          totalAdCost: 1,
          totalImpressions: 1,
          totalClicks: 1,
        },
      },
    ];

    const [result] = await SaleRecord.aggregate(agg); // extract 1st document

    const data = {
      totalSales: result?.totalSales || 0,
      totalAdCost: result?.totalAdCost || 0,
      totalImpressions: result?.totalImpressions || 0,
      totalClicks: result?.totalClicks || 0,
    };

    return ok(res, data);
  } catch (err) {
    console.error(err);
    return error(res, "Failed to fetch summary");
  }
};

/**
 * Table summary by shoe
 */
export const getTable = async (req, res) => {
  try {
    const { start, end } = req.query;
    const { startDate, endDate } = parseDateRange(start, end);

    // dyn db filter
    const match = {};
    if (startDate) match.date = { $gte: startDate };
    if (endDate)
      match.date = match.date
        ? { ...match.date, $lte: endDate }
        : { $lte: endDate };

        // pipeline below 

    const agg = [
      { $match: match },
      // group the data for a particular shoe and geting the fields sum
      {
        $group: {
          _id: "$shoeName", // group based on shoename
          sales: { $sum: "$sales" },
          adCost: { $sum: "$adCost" },
          impressions: { $sum: "$impressions" },
          clicks: { $sum: "$clicks" },
        },
      },
      {
        $project: {
          _id: 0,
          shoeName: "$_id",
          sales: 1,
          adCost: 1,
          impressions: 1,
          clicks: 1,
        },
      },
      { $sort: { shoeName: 1 } },
    ];

    const rows = await SaleRecord.aggregate(agg);
    // exceuteing the aggtn on Sales Record
    // data will be{shoename,sales,adcost,impre,clicks}

    // Grand totals
    const grandTotals = rows.reduce(
      (acc, r) => {
        acc.sales += r.sales || 0;
        acc.adCost += r.adCost || 0;
        acc.impressions += r.impressions || 0;
        acc.clicks += r.clicks || 0;
        return acc;
      },
      { sales: 0, adCost: 0, impressions: 0, clicks: 0 }
    );

    return ok(res, { rows, grandTotals });
  } catch (err) {
    console.error(err);
    return error(res, "Failed to fetch table data");
  }
};

/**
 * Line chart data per shoe,selected martrix and the date range
 */
export const getLine = async (req, res) => {
  try {
    const allowed = ["sales", "adCost", "impressions", "clicks"];
    const { shoe, metrics, start, end } = req.query;

    if (!shoe) return error(res, "shoe query param required", 400);
    if (!metrics)
      return error(res, "metrics query param required (comma separated)", 400);

    const chosen = metrics
      .split(",")
      .map((m) => m.trim()) // from normal strings to array of strings
      .filter((m) => allowed.includes(m));

    if (chosen.length === 0 || chosen.length > 2)
      return error(res, "Select 1 or 2 valid metrics", 400);

    const { startDate, endDate } = parseDateRange(start, end); // proper JS date obj
    // db match filter
    const match = { shoeName: shoe };
    if (startDate) match.date = { $gte: startDate };
    if (endDate)
      match.date = match.date
        ? { ...match.date, $lte: endDate }
        : { $lte: endDate };

    // aggtn pipeline
    const agg = [
      { $match: match }, // return only records for that shoe and date range
      // group records by day ,of a day and summing up
      // eg."_id": { "year": 2024, "month": 1, "day": 15 },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            day: { $dayOfMonth: "$date" },
          },
          sales: { $sum: "$sales" },
          adCost: { $sum: "$adCost" },
          impressions: { $sum: "$impressions" },
          clicks: { $sum: "$clicks" },
        },
      },
      // converting back to normal js date format
      {
        $project: {
          _id: 0,
          date: {
            $dateFromParts: {
              year: "$_id.year",
              month: "$_id.month",
              day: "$_id.day",
            },
          },
          sales: 1,
          adCost: 1,
          impressions: 1,
          clicks: 1,
        },
      },
      //from old to new sort means 1 asecending basically you can say and descending -1
      { $sort: { date: 1 } },
    ];

    const docs = await SaleRecord.aggregate(agg); // running aggreation

    // in the docs got all the metrix with data

    const data = docs.map((d) => {
      const out = { date: d.date.toISOString().slice(0, 10) }; // normal format
      chosen.forEach((k) => (out[k] = d[k] || 0));
      return out;
    });

    return ok(res, { shoe, metrics: chosen, data });
  } catch (err) {
    console.error(err);
    return error(res, "Failed to fetch line data");
  }
};
