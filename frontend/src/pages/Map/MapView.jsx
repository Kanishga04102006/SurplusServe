import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FiMapPin, FiClock, FiBox } from 'react-icons/fi';
import api from '../../services/api';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import './MapView.css';

// Fix for default marker icons in Leaflet with React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const foodIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const NgoIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const MapView = () => {
  const [donations, setDonations] = useState([]);
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const defaultCenter = [20.5937, 78.9629]; // India center
  const defaultZoom = 5;

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const [foodRes, userRes] = await Promise.all([
          api.get('/food?status=Available'),
          api.get('/admin/users?role=NGO') // Assuming this endpoint returns NGOs with coordinates
        ]);
        
        // Filter out items without valid coordinates
        const validFood = foodRes.data.data.filter(d => d.coordinates?.coordinates?.length === 2);
        const validNgos = userRes.data.data.filter(n => n.coordinates?.coordinates?.length === 2);
        
        setDonations(validFood);
        setNgos(validNgos);
      } catch (err) {
        console.error('Failed to load map data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMapData();
  }, []);

  if (loading) {
    return (
      <div style={{ height: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spinner size="xl" />
      </div>
    );
  }

  return (
    <div className="map-page animate-fade-in">
      <div className="map-overlay-panel card">
        <h2 className="text-label font-bold" style={{ marginBottom: '12px' }}>Map Legend</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src="https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png" alt="Food" style={{ height: '20px' }} />
            <span className="text-meta">Available Food ({donations.length})</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src="https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png" alt="NGO" style={{ height: '20px' }} />
            <span className="text-meta">Verified NGOs ({ngos.length})</span>
          </div>
        </div>
      </div>

      <MapContainer 
        center={donations.length > 0 ? [donations[0].coordinates.coordinates[1], donations[0].coordinates.coordinates[0]] : defaultCenter} 
        zoom={donations.length > 0 ? 12 : defaultZoom} 
        className="map-container"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Render Food Markers */}
        {donations.map(food => (
          <Marker 
            key={food._id} 
            position={[food.coordinates.coordinates[1], food.coordinates.coordinates[0]]}
            icon={foodIcon}
          >
            <Popup className="custom-popup">
              <div className="popup-content">
                {food.foodImage && (
                  <img src={food.foodImage} alt={food.foodName} className="popup-img" />
                )}
                <h3 className="popup-title">{food.foodName}</h3>
                <div className="popup-meta">
                  <FiBox /> {food.quantity} {food.unit}
                </div>
                <div className="popup-meta">
                  <FiClock /> Expires: {new Date(food.expirationTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
                <Button size="sm" onClick={() => navigate(`/food/${food._id}`)} style={{ marginTop: '8px', width: '100%' }}>
                  View Details
                </Button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Render NGO Markers */}
        {ngos.map(ngo => (
          <Marker 
            key={ngo._id} 
            position={[ngo.coordinates.coordinates[1], ngo.coordinates.coordinates[0]]}
            icon={NgoIcon}
          >
            <Popup className="custom-popup">
              <div className="popup-content">
                <h3 className="popup-title">{ngo.organization}</h3>
                <div className="popup-meta">
                  <Badge variant="info">Verified NGO</Badge>
                </div>
                <div className="popup-meta text-muted">
                  {ngo.address}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
