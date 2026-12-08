# McDonald App

This is Command Line Interface app to order food and beverages from McDonald.

Features:

- Lists all menu available
- Pick menu to order
- Cart for bulk order
- Historical Transaction

This app is written using NodeJS.

# Fungsi folder

1. index.js

   Merupakan menu utama. Terdapat import modules dan konfigurasi readline, serta pilihan untuk menuju:
   - browse and order
   - shopping cart
   - transaction history
   - exit

2. data/items.js

   Merupakan sumber data utama yang berisi kategori menu, nama makanan/minuman, serta harga masing-masing item.

3. menu/cart.js

   Merupakan file yang menggunakan array-of-object `cartItems` dari `data/items.js`, lalu melakukan update isi array-of-object `historyOrder` dan menampilkannya ke dalam konsol.

4. menu/history.js

   Merupakan file yang menggunakan data `historyOrder` dari `data/items.js`, lalu menampilkannya ke dalam konsol.

5. menu/main.js

   Merupakan file yang menampilkan daftar menu berdasarkan array-of-object `menuCategories` dari `data/items.js`, lalu melakukan pemanggilan `utils/orderMenu.js` dengan mengirimkan data kategori makanan yang dipilih.

6. utils/verification.js

   Merupakan file untuk mengecek apakah input sudah sesuai atau belum. Silakan gunakan ini di setiap pertanyaan readline baru. Jika ada kondisi yang tidak tersedia, silakan tambahkan sebelum pemanggilan fungsi ini.

7. utils/exit.js

   Merupakan file untuk keluar dari flow readline. Panggil fungsi ini hanya jika pengguna memutuskan keluar melalui menu.

8. /utils/orderMenu.js

   Merupakan file untuk melakukan pemesanan makanan. Menerima data kategori makanan yang dipilih dari file `menu/main.js` lalu melakukan update data `cartItems` di `data/items.js`

> **_Jika ada fungsi / file yang belum dicantumkan, silakan lakukan pull request fungsi / file yang bersangkutan._**
