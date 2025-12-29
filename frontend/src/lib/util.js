export function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString("en-US", {
        month: 'short', day: '2-digit', year: 'numeric',
    });
}



// import express from "express";
// import { formatDate } from "../lib/util.js";

// const router = express.Router();

// router.get("/format-date", (req, res) => {
//   const { date } = req.query;
//   res.json({ formatted: formatDate(date) });
// });

// export default router;