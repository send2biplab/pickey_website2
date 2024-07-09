import { createState } from "@hookstate/core";
const GlobalState = createState({
  TotalItem: 0,
  //   TotalCost: 0,
  //   Preferences: [],
  //   orderdata: [{deliveryCharge: {amount: 0, gst: 0}}],
  //   AddresData: [],
  //   TimeSlot: '',
  //   canproceed: false,
  BookingData: {},
  BookingLocation: "",
  latlng: [],
  tripDetails: [],
});
export default GlobalState;
