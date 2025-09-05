require('dotenv').config();
const mongoose = require('mongoose');
const Ipo = require('./Ipo');
const Upcoming = require('./UpcomingIpo');
const Ongoing = require('./OngoingIpo');
const NewListed = require('./NewListedIpo');

async function migrateData() {
  try {
    mongoose.connect('mongodb+srv://abhishekmadhura34:Abhi123@cluster0.qlez5dh.mongodb.net/IPO?retryWrites=true&w=majority&appName=Cluster0', {
  
    }).then(() => console.log('MongoDB connected'))
      .catch(err => console.log(err));
    const upcoming = await Upcoming.find({});
    const ongoing = await Ongoing.find({});
    const newlisted = await NewListed.find({});

    const allIpos = [
      ...upcoming.map(ipo => ({ ...ipo.toObject(), status: 'Upcoming' })),
      ...ongoing.map(ipo => ({ ...ipo.toObject(), status: 'Ongoing' })),
      ...newlisted.map(ipo => ({ ...ipo.toObject(), status: 'New Listed' })),
    ];

    if (allIpos.length > 0) {
      await Ipo.insertMany(allIpos);
      console.log('✅ IPOs migrated successfully!');
    } else {
      console.log('⚠️ No IPO data found to migrate.');
    }

    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Migration error:', err);
    mongoose.connection.close();
  }
}

migrateData();
