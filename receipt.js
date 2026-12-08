function mcdReceipt(
  custName,
  orderType,
  cartItems,
  subtotal,
  tax,
  grandTotal,
  paymentAmount,
) {
  const change = paymentAmount - Math.round(grandTotal);
  const transTime = new Date().toLocaleString("id-ID");
  const orderNo = Math.floor(100 + Math.random() * 900);
  const transCode = "MCD-" + Date.now().toString().slice(-5);

  return {
    orderNo,
    code: transCode,
    time: transTime,
    customer: custName.trim(),
    type: orderType,
    items: [...cartItems],
    subtotal,
    tax,
    total: Math.round(grandTotal),
    pay: paymentAmount,
    change,
  };
}

function showReceipt(trx) {
  console.log("\n           McDonald's Cibubur / Gunung Putri");
  console.log("=======================================================");
  console.log(`No. Pesanan : #${trx.orderNo} (${trx.type.toUpperCase()})`);
  console.log(`Kode Struk  : ${trx.code}`);
  console.log(`Waktu       : ${trx.time}`);
  console.log(`Pemesan     : ${trx.customer}`);
  console.log("-------------------------------------------------------");

  trx.items.forEach((item, index) => {
    const totalItem = item.price * item.amount;
    console.log(`${index + 1}. ${item.name}`);
    console.log(
      `   ${item.amount}x @ ${formatRupiah(item.price)} = ${formatRupiah(totalItem)}`,
    );
  });

  console.log("-------------------------------------------------------");
  console.log(`Subtotal        : ${formatRupiah(trx.subtotal)}`);
  console.log(`PB1 10%         : ${formatRupiah(trx.tax)}`);
  console.log(`TOTAL BAYAR     : ${formatRupiah(trx.total)}`);
  console.log(`Tunai           : ${formatRupiah(trx.pay)}`);
  console.log(`Kembalian       : ${formatRupiah(trx.change)}`);
  console.log("\n     Terima kasih telah berkunjung ke McDonald's!\n");
}
