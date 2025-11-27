const express = require('express');
const moment = require('moment');
const PDFDocument = require('pdfkit');
const db = require('../db');

const router = express.Router();

router.get('/download-invoice', (req, res) => {
  const { transactionId } = req.query;

  if (!transactionId) {
    return res.status(400).json({ success: false, message: "Transaction ID is required" });
  }

  const selectTxnQuery = `SELECT * FROM transactions WHERE merchantTransactionId = ?`;

  db.query(selectTxnQuery, [transactionId], (txnErr, txnResults) => {
    if (txnErr || txnResults.length === 0) {
      return res.status(500).json({ success: false, message: "Error fetching transaction" });
    }

    const txn = txnResults[0];

    const selectUserQuery = `SELECT name, email, mobile FROM user WHERE user_id = ?`;
    db.query(selectUserQuery, [txn.user_id], (userErr, userResults) => {
      if (userErr || userResults.length === 0) {
        return res.status(500).json({ success: false, message: "Error fetching user info" });
      }

      const user = userResults[0];
      const doc = new PDFDocument({
        margin: 50,
        size: 'A4',
        bufferPages: true
      });

      res.setHeader('Content-Disposition', `attachment; filename=Invoice_${txn.merchantTransactionId}.pdf`);
      res.setHeader('Content-Type', 'application/pdf');
      doc.pipe(res);

      // HEADER
      doc
        .font('Helvetica-Bold')
        .fontSize(28)
        .fillColor('#0057E7')
        .text('INVOICE', { align: 'center' })
        .moveDown(0.5)
        .fontSize(10)
        .fillColor('#666666')
        .text(`Invoice #${txn.merchantTransactionId}`, { align: 'center' })
        .moveDown(2);

      // COMPANY INFO
      doc
        .font('Helvetica-Bold')
        .fontSize(14)
        .fillColor('#0057E7')
        .text('Pets24x7', 50, 120)
        .font('Helvetica')
        .fontSize(10)
        .text('AK Estate, Radisson Blu Hotel', 50, 140)
        .text('Udyog Nagar, Goregaon West', 50, 155)
        .text('Mumbai, Maharashtra 400062', 50, 170)
        .text('Phone: +91 9876543210 | Email: hello@pets24x7.com', 50, 185)
        .moveDown();

      doc
        .moveTo(50, 205)
        .lineTo(550, 205)
        .lineWidth(2)
        .stroke('#0057E7')
        .moveDown();

      // BILLING INFO
      doc
        .font('Helvetica')
        .fontSize(12)
        .fillColor('#333333')
        .text('From:', 50, 225)
        .font('Helvetica-Bold')
        .text('Pets24x7 Pvt. Ltd.', 50, 240)
        .font('Helvetica')
        .text('Mumbai, Maharashtra 400062', 50, 255)
        .text('GSTIN: 22AAAAA0000A1Z5', 50, 270);

      doc
        .font('Helvetica')
        .text('Bill To:', 300, 225)
        .font('Helvetica-Bold')
        .text(user.name || 'Customer', 300, 240)
        .font('Helvetica')
        .text(`Email: ${user.email || '-'}`, 300, 255)
        .text(`Phone: ${user.mobile || '-'}`, 300, 270)
        .moveDown();

      doc
        .font('Helvetica')
        .text('Invoice Date:', 300, 300)
        .text(moment(txn.created_at).format('MMMM D, YYYY'), 380, 300)
        .text('Due Date:', 300, 315)
        .text(moment(txn.created_at).add(7, 'days').format('MMMM D, YYYY'), 380, 315)
        .moveDown();

      // ITEM TABLE
      doc
        .font('Helvetica-Bold')
        .fillColor('#FFFFFF')
        .rect(50, 340, 500, 25)
        .fill('#0057E7')
        .text('Description', 50, 345)
        .text('Qty', 350, 345)
        .text('Rate', 400, 345)
        .text('Amount', 470, 345, { align: 'right' });

      // Row
      let y = 375;
      doc
        .font('Helvetica')
        .fillColor('#333333')
        .text(txn.plan_name || 'Pet Service', 50, y)
        .text('1', 350, y)
        .text(`Rs ${txn.amount}`, 400, y)
        .text(`Rs ${txn.amount}`, 470, y, { align: 'right' });

      // Line below row
      y += 30;
      doc
        .moveTo(50, y)
        .lineTo(550, y)
        .lineWidth(1)
        .stroke('#0057E7');

      // TOTALS
      y += 20;
      doc
        .font('Helvetica-Bold')
        .text('Subtotal:', 400, y)
        .text(`Rs ${txn.amount}`, 470, y, { align: 'right' });

      y += 15;
      doc
        .text('Tax (0%):', 400, y)
        .text('Rs 0', 470, y, { align: 'right' });

      y += 20;
      doc
        .fontSize(14)
        .text('Total:', 400, y)
        .text(`Rs ${txn.amount}`, 470, y, { align: 'right' });

      y += 20;
      doc
        .fontSize(10)
        .text('Amount paid in full', 400, y, { align: 'right' });

      // FOOTER
      doc
        .font('Helvetica')
        .fontSize(10)
        .fillColor('#666666')
        .text('Payment Terms: Due upon receipt', 50, 500)
        .text('Payment Method: Online Payment', 50, 515)
        .text(`Payment Status: ${txn.status || 'Paid'}`, 50, 530)
        .moveDown();

      doc.moveDown(3);
      doc
        .font('Helvetica-Bold')
        .fontSize(12)
        .fillColor('#0057E7')
        .text('Thank you for your business!', { align: 'center' })
        .moveDown();

      doc.end();
    });
  });
});

module.exports = router;