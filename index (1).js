
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

const plans = {
  "VIP1": 583,
  "VIP2": 1333,
  "VIP3": 2727,
  "VIP4": 5769,
  "VIP5": 10638,
  "VIP6": 23255,
  "VIP7": 50000,
  "VIP8": 142857,
  "VIP9": 283333
};

exports.dailyEarnings = functions.pubsub.schedule('every 24 hours').onRun(async () => {
  const db = admin.firestore();
  const usersRef = db.collection('users');
  const snapshot = await usersRef.get();

  const batch = db.batch();
  snapshot.forEach(doc => {
    const data = doc.data();
    const vip = data.vipPlan;
    if (vip && plans[vip]) {
      const newBalance = (data.balance || 0) + plans[vip];
      batch.update(doc.ref, { balance: newBalance });
    }
  });

  await batch.commit();
  console.log('Daily earnings added.');
  return null;
});
