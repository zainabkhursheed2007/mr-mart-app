// Edit the shared business details and delivery rules here.
export const siteInfo = {
  businessName: 'Mr.Mart',
  tagline: 'Your neighbourhood grocery store, online',
  supportEmail: 'mrmart.support@gmail.com',
  supportHours: '9 AM to 9 PM, every day',
  servedCities: ['Rawalpindi', 'Islamabad', 'Lahore', 'Karachi', 'Peshawar'],
  minimumOrder: 500,
  freeDeliveryAbove: 2000,
  standardDeliveryFee: 150,
  deliveryTime: 'within 60 minutes',
  paymentMethods: ['Cash on Delivery', 'Debit/Credit Card', 'Easypaisa', 'JazzCash'],
  lastUpdated: 'December 2026',
  reportWithinHours: 24,
};

export const studentNotice = `${siteInfo.businessName} is a student project. Orders placed on this site are for demonstration and will not be delivered.`;
export const cityList = new Intl.ListFormat('en', {style: 'long', type: 'conjunction'}).format(siteInfo.servedCities);
