const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
exports.creditDailyProfits = functions.pubsub.schedule('every 24 hours').onRun(async (context) => {
  const today = new Date().toISOString().slice(0,10);
  const usersSnap = await db.collection('users').get();
  const ops = [];
  usersSnap.forEach(userDoc => {
    const data = userDoc.data();
    const last = data.lastCreditDate || null;
    if(last === today) return;
    const active = data.active || [];
    let totalCredit = 0;
    active.forEach(a => { if(a && a.daily) totalCredit += Number(a.daily || 0); });
    const uref = db.collection('users').doc(userDoc.id);
    if(totalCredit > 0) {
      ops.push(uref.update({ balance: admin.firestore.FieldValue.increment(totalCredit), lastCreditDate: today }));
      const txRef = db.collection('transactions').doc();
      ops.push(txRef.set({ uid: userDoc.id, amount: totalCredit, type: 'daily_credit', date: admin.firestore.FieldValue.serverTimestamp() }));
    } else {
      ops.push(uref.update({ lastCreditDate: today }));
    }
  });
  await Promise.all(ops);
  console.log('Daily credit job finished for', today);
  return null;
});
