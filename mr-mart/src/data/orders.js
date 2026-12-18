// Fictional demo data for the Mr.Mart HCI prototype.
export const orders = [
  {
    "id": 1,
    "orderNumber": "MM-2026-1001",
    "userId": 1,
    "date": "2026-11-28",
    "items": [
      {
        "productId": 1,
        "name": "Mangoes",
        "quantity": 2,
        "unit": "kg",
        "price": 300,
        "subtotal": 600
      },
      {
        "productId": 12,
        "name": "Fresh milk",
        "quantity": 2,
        "unit": "litre",
        "price": 210,
        "subtotal": 420
      },
      {
        "productId": 17,
        "name": "White bread",
        "quantity": 1,
        "unit": "pack",
        "price": 180,
        "subtotal": 180
      }
    ],
    "total": 1200,
    "paymentMethod": "Cash on Delivery",
    "status": "Delivered"
  },
  {
    "id": 2,
    "orderNumber": "MM-2026-1002",
    "userId": 2,
    "date": "2026-12-02",
    "items": [
      {
        "productId": 6,
        "name": "Onions",
        "quantity": 2,
        "unit": "kg",
        "price": 120,
        "subtotal": 240
      },
      {
        "productId": 8,
        "name": "Potatoes",
        "quantity": 3,
        "unit": "kg",
        "price": 100,
        "subtotal": 300
      },
      {
        "productId": 21,
        "name": "Chicken curry cut",
        "quantity": 1,
        "unit": "kg",
        "price": 660,
        "subtotal": 660
      }
    ],
    "total": 1200,
    "paymentMethod": "Debit Card",
    "status": "Delivered"
  },
  {
    "id": 3,
    "orderNumber": "MM-2026-1003",
    "userId": 3,
    "date": "2026-12-08",
    "items": [
      {
        "productId": 26,
        "name": "Black tea",
        "quantity": 1,
        "unit": "pack",
        "price": 520,
        "subtotal": 520
      },
      {
        "productId": 31,
        "name": "Glucose biscuits",
        "quantity": 3,
        "unit": "pack",
        "price": 75,
        "subtotal": 225
      },
      {
        "productId": 33,
        "name": "Potato chips",
        "quantity": 2,
        "unit": "pack",
        "price": 100,
        "subtotal": 200
      }
    ],
    "total": 945,
    "paymentMethod": "Cash on Delivery",
    "status": "Cancelled"
  },
  {
    "id": 4,
    "orderNumber": "MM-2026-1004",
    "userId": 1,
    "date": "2026-12-14",
    "items": [
      {
        "productId": 11,
        "name": "Desi eggs",
        "quantity": 1,
        "unit": "dozen",
        "price": 480,
        "subtotal": 480
      },
      {
        "productId": 13,
        "name": "Plain yogurt (Dahi)",
        "quantity": 2,
        "unit": "kg",
        "price": 280,
        "subtotal": 560
      },
      {
        "productId": 16,
        "name": "Plain naan",
        "quantity": 4,
        "unit": "piece",
        "price": 40,
        "subtotal": 160
      }
    ],
    "total": 1200,
    "paymentMethod": "Cash on Delivery",
    "status": "Out for Delivery"
  },
  {
    "id": 5,
    "orderNumber": "MM-2026-1005",
    "userId": 2,
    "date": "2026-12-10",
    "items": [
      {
        "productId": 36,
        "name": "Laundry detergent",
        "quantity": 1,
        "unit": "kg",
        "price": 520,
        "subtotal": 520
      },
      {
        "productId": 37,
        "name": "Dishwashing liquid",
        "quantity": 1,
        "unit": "pack",
        "price": 320,
        "subtotal": 320
      },
      {
        "productId": 38,
        "name": "Bath soap",
        "quantity": 2,
        "unit": "piece",
        "price": 150,
        "subtotal": 300
      }
    ],
    "total": 1140,
    "paymentMethod": "JazzCash",
    "status": "Delivered"
  }
];

export default orders;
