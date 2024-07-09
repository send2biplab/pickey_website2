import GoogleMapReact from "google-map-react";
import LocationMarker from "../components/LocationMarker";
const Map = ({ center, zoom }) => {
  return (
    <div>
      <GoogleMapReact
        bootstrapURLKeys={{
          key: "AIzaSyBCszp5-Zs8ICl6hczTUjJ6CVbjwj581-Q",
        }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
      >
        <LocationMarker lat={center.lat} lng={center.lng} />
      </GoogleMapReact>
    </div>
  );
};
const defaultProps = {
  center: {
    lat: 22.642,
    lng: 88.4312,
  },
  zoom: 11,
};
export default Map;
