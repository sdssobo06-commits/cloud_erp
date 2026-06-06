export type Customer = { id: number; name: string; email: string; phone: string; company_name: string; tier: "Platinum"|"Gold"|"Silver"|"Bronze"; created_at: string };
export type Order = { id: number; customer_id: number; order_date: string; status: "Pending"|"Processing"|"Shipped"|"Delivered"|"Cancelled"; total_amount: number; currency: "USD"|"EUR"|"GBP"; shipping_address: string };
export type Payment = { id: number; order_id: number; payment_date: string; amount: number; payment_method: "Wire"|"Card"|"PayPal"|"Crypto"; status: "Paid"|"Pending"|"Failed" };
export type Product = { id: number; sku: string; name: string; category: string; size: string; color: string; wholesale_price: number; image_url: string };
export type Inventory = { id: number; product_id: number; warehouse_id: string; quantity: number; shelf_location: string; last_updated: string };

export const customers: Customer[] = [
  { id: 1, name: "Aigerim Nazarova", email: "a.nazarova@steppemerch.kz", phone: "+7 701 555 0142", company_name: "Steppe Merchandise LLC", tier: "Platinum", created_at: "2024-03-12" },
  { id: 2, name: "Marco Ricci", email: "marco@milano-textiles.it", phone: "+39 02 5550 884", company_name: "Milano Textiles SpA", tier: "Gold", created_at: "2024-05-18" },
  { id: 3, name: "Fatima El-Sayed", email: "fatima@cairobazaar.eg", phone: "+20 100 555 7711", company_name: "Cairo Bazaar Distributors", tier: "Gold", created_at: "2024-07-02" },
  { id: 4, name: "James Whitford", email: "james@whitford-apparel.co.uk", phone: "+44 20 7946 0991", company_name: "Whitford Apparel Ltd", tier: "Platinum", created_at: "2023-11-04" },
  { id: 5, name: "Linh Tran", email: "linh@saigonwholesale.vn", phone: "+84 28 5555 7321", company_name: "Saigon Wholesale Co", tier: "Silver", created_at: "2025-01-22" },
  { id: 6, name: "Daniel García", email: "daniel@bcn-mayorista.es", phone: "+34 93 555 7733", company_name: "BCN Mayorista", tier: "Silver", created_at: "2025-02-08" },
  { id: 7, name: "Olivia Chen", email: "olivia@pacificthread.us", phone: "+1 415 555 2204", company_name: "Pacific Thread Inc", tier: "Bronze", created_at: "2025-04-19" },
];

export const products: Product[] = [
  { id: 101, sku: "MJ-DNM-001", name: "Selvedge Denim Jacket", category: "Outerwear", size: "M", color: "Indigo", wholesale_price: 38.50, image_url: "" },
  { id: 102, sku: "WS-COT-220", name: "Pima Cotton Tee", category: "Tops", size: "L", color: "Slate", wholesale_price: 7.20, image_url: "" },
  { id: 103, sku: "TR-LIN-330", name: "Linen Trousers", category: "Bottoms", size: "32", color: "Sand", wholesale_price: 14.80, image_url: "" },
  { id: 104, sku: "DR-SLK-410", name: "Silk Wrap Dress", category: "Dresses", size: "S", color: "Emerald", wholesale_price: 42.00, image_url: "" },
  { id: 105, sku: "KN-MER-505", name: "Merino Knit Sweater", category: "Knitwear", size: "L", color: "Charcoal", wholesale_price: 28.90, image_url: "" },
  { id: 106, sku: "AC-LTH-610", name: "Leather Belt", category: "Accessories", size: "OS", color: "Cognac", wholesale_price: 9.50, image_url: "" },
  { id: 107, sku: "JK-WOL-720", name: "Wool Overcoat", category: "Outerwear", size: "XL", color: "Navy", wholesale_price: 62.00, image_url: "" },
  { id: 108, sku: "SH-CHM-815", name: "Chambray Shirt", category: "Tops", size: "M", color: "Sky", wholesale_price: 11.30, image_url: "" },
];

export const orders: Order[] = [
  { id: 9001, customer_id: 1, order_date: "2026-05-28", status: "Shipped", total_amount: 24850, currency: "USD", shipping_address: "Almaty, Dostyk Ave 132" },
  { id: 9002, customer_id: 4, order_date: "2026-05-30", status: "Processing", total_amount: 41200, currency: "GBP", shipping_address: "London, Camden High St 88" },
  { id: 9003, customer_id: 2, order_date: "2026-06-01", status: "Delivered", total_amount: 18900, currency: "EUR", shipping_address: "Milano, Via Montenapoleone 14" },
  { id: 9004, customer_id: 3, order_date: "2026-06-02", status: "Pending", total_amount: 9750, currency: "USD", shipping_address: "Cairo, Tahrir Square 5" },
  { id: 9005, customer_id: 5, order_date: "2026-06-03", status: "Processing", total_amount: 6420, currency: "USD", shipping_address: "Ho Chi Minh, Dist. 1" },
  { id: 9006, customer_id: 6, order_date: "2026-06-04", status: "Shipped", total_amount: 12300, currency: "EUR", shipping_address: "Barcelona, Passeig de Gràcia 22" },
  { id: 9007, customer_id: 7, order_date: "2026-06-05", status: "Cancelled", total_amount: 3100, currency: "USD", shipping_address: "San Francisco, Market St 901" },
  { id: 9008, customer_id: 1, order_date: "2026-06-05", status: "Processing", total_amount: 31500, currency: "USD", shipping_address: "Astana, Kabanbay Batyr 17" },
];

export const payments: Payment[] = [
  { id: 7001, order_id: 9001, payment_date: "2026-05-28", amount: 24850, payment_method: "Wire", status: "Paid" },
  { id: 7002, order_id: 9002, payment_date: "2026-05-30", amount: 20600, payment_method: "Wire", status: "Paid" },
  { id: 7003, order_id: 9003, payment_date: "2026-06-01", amount: 18900, payment_method: "Card", status: "Paid" },
  { id: 7004, order_id: 9004, payment_date: "2026-06-02", amount: 0, payment_method: "Wire", status: "Pending" },
  { id: 7005, order_id: 9005, payment_date: "2026-06-03", amount: 3210, payment_method: "PayPal", status: "Pending" },
  { id: 7006, order_id: 9006, payment_date: "2026-06-04", amount: 12300, payment_method: "Card", status: "Paid" },
  { id: 7007, order_id: 9007, payment_date: "2026-06-05", amount: 0, payment_method: "Card", status: "Failed" },
  { id: 7008, order_id: 9008, payment_date: "2026-06-05", amount: 15750, payment_method: "Crypto", status: "Paid" },
];

export const inventory: Inventory[] = [
  { id: 1, product_id: 101, warehouse_id: "WH-EU-FRA-01", quantity: 1240, shelf_location: "A12-S03-B07", last_updated: "2026-06-05 09:14" },
  { id: 2, product_id: 102, warehouse_id: "WH-EU-FRA-01", quantity: 8820, shelf_location: "B04-S01-B12", last_updated: "2026-06-05 11:22" },
  { id: 3, product_id: 103, warehouse_id: "WH-US-LAX-02", quantity: 540, shelf_location: "C08-S05-B02", last_updated: "2026-06-04 17:40" },
  { id: 4, product_id: 104, warehouse_id: "WH-EU-FRA-01", quantity: 320, shelf_location: "D02-S02-B09", last_updated: "2026-06-05 08:01" },
  { id: 5, product_id: 105, warehouse_id: "WH-AS-SGN-03", quantity: 2110, shelf_location: "A05-S04-B11", last_updated: "2026-06-05 12:55" },
  { id: 6, product_id: 106, warehouse_id: "WH-US-LAX-02", quantity: 4520, shelf_location: "E11-S01-B03", last_updated: "2026-06-05 10:30" },
  { id: 7, product_id: 107, warehouse_id: "WH-EU-FRA-01", quantity: 180, shelf_location: "D14-S03-B05", last_updated: "2026-06-05 07:48" },
  { id: 8, product_id: 108, warehouse_id: "WH-AS-SGN-03", quantity: 3640, shelf_location: "B09-S02-B14", last_updated: "2026-06-05 13:10" },
];

export const warehouses = ["WH-EU-FRA-01", "WH-US-LAX-02", "WH-AS-SGN-03"];
