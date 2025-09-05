const express = require('express');
const router = express.Router();
const TotalIpo = require('../models/Ipo'); // Consolidated IPO collection

router.get('/dashboard', async (req, res) => {
  try {
    // Fetch all IPOs
    const allIpos = await TotalIpo.find();

    // Filter by status
    const upcomingIpos = allIpos.filter(ipo => ipo.status === 'Upcoming');
    const ongoingIpos = allIpos.filter(ipo => ipo.status === 'Ongoing');
    const newListedIpos = allIpos.filter(ipo => ipo.status === 'New Listed');

    // Total IPOs count
    const totalIpos = allIpos.length;

    // Gain/Loss calculation (only for 'New Listed' IPOs with currentReturn)
    const ipoInGain = newListedIpos.filter(ipo => {
      const ret = parseFloat(ipo.currentReturn);
      return !isNaN(ret) && ret > 0;
    }).length;

    const ipoInLoss = newListedIpos.filter(ipo => {
      const ret = parseFloat(ipo.currentReturn);
      return !isNaN(ret) && ret <= 0;
    }).length;

    const quickLinks = [
      {
        name: "NSE India",
        url: "https://www.nseindia.com",
        logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLHjt7DhJ_CxHkTnHVrsuK8eeV_RHUTv5Sqg&s"
      },
      {
        name: "BSE India",
        url: "https://www.bseindia.com",
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/50/BSE_logo.svg"
      },
      {
        name: "SEBI",
        url: "https://www.sebi.gov.in",
        logoUrl: "https://icon2.cleanpng.com/20180409/itq/kisspng-securities-and-exchange-board-of-india-act-1992-s-exchange-5acb640b4e3583.4082041215232788593204.jpg"
      },
      {
        name: "Money Control",
        url: "https://www.moneycontrol.com",
        logoUrl: "https://play-lh.googleusercontent.com/qTe9gNn4oQ_TRLtVqWBr_CeqXqcSMniRo1kZOUKLcK0huJ6V3qL6ibEOnK6Xls1k4Rg"
      }
    ];

    res.json({
      ipoDashboardIndia: {
        inGain: ipoInGain,
        inLoss: ipoInLoss,
        total: totalIpos
      },
      mainBoardIpo: {
        upcoming: upcomingIpos.length,
        ongoing: ongoingIpos.length,
        newListed: newListedIpos.length
      },
      quickLinks
    });

  } catch (err) {
    console.error('Error fetching IPO dashboard data:', err);
    res.status(500).json({ error: 'Server error while fetching IPO dashboard data.' });
  }
});

module.exports = router;
