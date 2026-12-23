/** Canned knowledge used by the mock chat and the home-page demo. */
export const demos = [
  { id: "college", label: "College", file: "Admission brochure.pdf", color: "#2f4be0",
    lines: ["Undergraduate programmes run for four years across six branches.", "The B.Tech tuition fee is ₹1,20,000 per academic year.", "Applications for the 2027 batch close on 30 June 2027.", "Separate hostels are available for 600 students on campus."],
    qa: [["What is the B.Tech fee?", "The B.Tech tuition fee is ₹1,20,000 per academic year.", 1], ["When do applications close?", "Applications for the 2027 batch close on 30 June 2027.", 2], ["Is there a hostel?", "Yes. There are separate hostels on campus for 600 students.", 3]] },
  { id: "factory", label: "Manufacturer", file: "Pump catalogue.pdf", color: "#0b7a60",
    lines: ["The CX series covers flow rates from 10 to 120 m³/h.", "Model CX-50 delivers a maximum head of 45 metres.", "Standard lead time is three weeks from confirmed order.", "Every pump carries an 18-month warranty on parts."],
    qa: [["Which pump handles a 40 m head?", "The CX-50 works for that. It is rated up to 45 metres of head.", 1], ["What is the lead time?", "Standard lead time is three weeks after your order is confirmed.", 2], ["What warranty do you give?", "Every pump has an 18-month warranty on parts.", 3]] },
  { id: "store", label: "Online store", file: "Store policies.html", color: "#93600a",
    lines: ["Orders placed before 2 pm are dispatched the same day.", "Delivery to metro cities takes two to four working days.", "Unused items can be returned within 15 days of delivery.", "Cash on delivery is available on orders under ₹5,000."],
    qa: [["How long does delivery take?", "Metro deliveries take two to four working days.", 1], ["Can I return an item?", "Yes, unused items can be returned within 15 days of delivery.", 2], ["Do you offer cash on delivery?", "Yes, for orders under ₹5,000.", 3]] },
] as const;
