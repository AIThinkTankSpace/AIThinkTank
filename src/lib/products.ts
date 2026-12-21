// What people can buy. Safe to use in the browser.
export const officeLevelTwo = {
  id: "office-level-2",
  name: "Level 2: I know when it is wrong",
  // In paise, as Razorpay counts it
  amount: 9900,
  price: "₹99",
  href: "/for/office-and-bank-staff/level-2",
};

// Shown on the policy pages and beside the Buy button.
export const contactEmail = "";

// The Buy button stays off until the Razorpay key and a contact email are in place.
export const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";
export const paymentsOpen = Boolean(razorpayKeyId && contactEmail);
