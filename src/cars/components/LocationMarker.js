import { Icon } from "@iconify/react";
import locationIcon from "@iconify/icons-mdi/file-alert";
const LocationMarker = ({ lat, lng, onClick }) => {
  return (
    <div className="location-marker" onClick={onClick}>
      <Icon icon={locationIcon} style={{ fontSize: 36, color: "red" }} />
    </div>
  );
};
export default LocationMarker;
