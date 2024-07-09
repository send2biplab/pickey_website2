export const getOrderStateColor = (state) => {
  switch (state) {
    case "pending":
      return "#d46b08";
    case "PENDING":
      return "#d46b08";
    case "debit":
      return "#d46b08";
    case "CREATED":
      return "#d46b08";
    case "PROCESSING":
      return "#531dab";
    case "CANCELLED":
      return "#cf1322";
    case "SHIPPED":
      return "#096dd9";
    case "COMPLETE":
      return "#389e0d";
    case "Approved":
      return "#389e0d";
      case "Link":
        return "#389e0d";

    case "credit":
      return "#389e0d";
    default:
      return "";
  }
};
export const getOrderStateTextForCustomer = (
  state,
  isDeliveryOrder = false
) => {
  switch (state) {
    case "pending":
      return "WAITING TO ACCEPT";
    case "tripStarted":
      return "TRIP STARTED";
    case "rejected":
      return "REJECTED";
    case "Cancel":
        return "Cancel";
    case "debit":
        return "Debit";
    case "credit":
        return "Credit";
    case "accepted":
      return "ACCEPTED";
    case "SHIPPED":
      return isDeliveryOrder ? "OUT FOR DELIVERY" : "READY FOR PICKUP";
    case "tripEnded":
      return "COMPLETE";
    default:
      return "";
  }
};

export const getSettlementStatusText = (state) => {
  switch (state) {
    case "PENDING":
      return "Approved";
    case "pending":
      return "Pending";
    case "Approved":
      return "Approved";
    case "INITIATED":
      return "Sent to Bank";
    case "PROCESSED":
      return "Transferred";
    case "FAILED":
      return "Rejected by Bank";
    case "REFUNDED":
      return "Refunded";
    default:
      return "";
  }
};
export const deliveryType = [
  { label: "Home Delivery   ", value: "DELIVERY" },
  { label: "Self Pickup   ", value: "PICKUP" },
];

export const paymentType = (acceptsCOD = false) => {
  if (acceptsCOD) {
    return [
      { label: "Pay Online   ", value: "PREPAID" },
      { label: "Cash on Delivery   ", value: "COD" },
    ];
  } else {
    return [{ label: "Pay Online   ", value: "PREPAID" }];
  }
};
export const formatCurrency = (
  number = "0",
  precision = 0,
  hidePrecesionWhenZero = false,
  currency = "INR"
) => {
  if (!isFinite(number)) {
    return "";
  }
  const numbersAfterDecimals =
    hidePrecesionWhenZero && number % 1 === 0 ? 0 : precision;
  if (currency === "INR") {
    return `₹${number.toFixed(numbersAfterDecimals)}`;
  }
  return number;
};


  export const getDurationTime = [
    {
      id: 1,
      time: "12:00 AM",
    },
    {
      id: 2,
      time: "12:30 AM",
    },
    {
      id: 3,
      time: "1:00 AM",
    },
    {
      id: 4,
      time: "1:30 AM",
    },
    {
      id: 5,
      time: "2:00 AM",
    },
    {
      id: 6,
      time: "3:00 AM",
    },
    {
      id: 7,
      time: "3:30 AM",
    },
    {
      id: 8,
      time: "4:00 AM",
    },
    {
      id: 9,
      time: "4:30 AM",
    },
    {
      id: 10,
      time: "12.30 AM",
    },
    {
      id: 11,
      time: "5:00 AM",
    },
    {
      id: 12,
      time: "5:30 AM",
    },
    {
      id: 13,
      time: "6:00 AM",
    },
    {
      id: 14,
      time: "6:30 AM",
    },
    {
      id: 15,
      time: "7:00 AM",
    },
    {
      id: 16,
      time: "7:30 AM",
    },
    {
      id: 17,
      time: "8:00 AM",
    },
    {
      id: 18,
      time: "8:30 AM",
    },
    {
      id: 19,
      time: "9:00 AM",
    },
    {
      id: 20,
      time: "7:00 AM",
    },
    {
      id: 21,
      time: "9:30 AM",
    },
    {
      id: 22,
      time: "10:00 AM",
    },
    {
      id: 23,
      time: "10:30 AM",
    },
    {
      id: 24,
      time: "11:00 AM",
    },
    {
      id: 25,
      time: "11:30 AM",
    },
    {
      id: 26,
      time: "12:00 PM",
    },
    {
      id: 27,
      time: "12:30 PM",
    },
    {
      id: 28,
      time: "1:00 PM",
    },
    {
      id: 29,
      time: "1:30 PM",
    },
    {
      id: 30,
      time: "2:00 PM",
    },
    {
      id: 31,
      time: "2:30 PM",
    },
    {
      id: 32,
      time: "3:00 PM",
    },
    {
      id: 33,
      time: "3:30 PM",
    },
    {
      id: 34,
      time: "4:00 PM",
    },
    {
      id: 35,
      time: "4:30 PM",
    },
    {
      id: 36,
      time: "5:00 PM",
    },
    {
      id: 37,
      time: "5:30 PM",
    },
    {
      id: 38,
      time: "6:00 PM",
    },
    {
      id: 39,
      time: "6:30 PM",
    },
    {
      id: 40,
      time: "7:00 PM",
    },
    {
      id: 41,
      time: "7:30 PM",
    },
    {
      id: 42,
      time: "8:00 PM",
    },
    {
      id: 43,
      time: "8:30 PM",
    },
    {
      id: 44,
      time: "9:00 PM",
    },
    {
      id: 45,
      time: "9:30 PM",
    },
    {
      id: 46,
      time: "10:00 PM",
    },
    {
      id: 47,
      time: "10:30 PM",
    },
    {
      id: 48,
      time: "11:00 PM",
    },
    {
      id: 49,
      time: "11:30 PM",
    },
  ];




