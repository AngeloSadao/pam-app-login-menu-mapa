import "leaflet/dist/leaflet.css";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";

import { useState, useEffect } from "react";

// ÍCONE
const icon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

// PONTOS FIXOS - São Paulo e Rio de Janeiro
const pontoSaoPaulo = [-23.5505, -46.6333];
const pontoRio = [-22.9068, -43.1729];

export default function MapaPontoFixo() {

  const [rota, setRota] = useState([]);
  const [distancia, setDistancia] = useState("");
  const [tempo, setTempo] = useState("");

  useEffect(() => {

    const url =
      "https://router.project-osrm.org/route/v1/driving/" +
      pontoSaoPaulo[1] + "," + pontoSaoPaulo[0] + ";" +
      pontoRio[1] + "," + pontoRio[0] +
      "?overview=full&geometries=geojson";

    fetch(url)
      .then(res => res.json())
      .then(data => {

        if (data.routes.length > 0) {

          const route = data.routes[0];

          const coords = route.geometry.coordinates;

          const latlngs = coords.map(c => [c[1], c[0]]);

          setRota(latlngs);

          const km = (route.distance / 1000).toFixed(2);
          setDistancia(km);

          const horas = (route.duration / 3600).toFixed(2);
          setTempo(horas);
        }
      });

  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative"
      }}
    >

      {/* PAINEL */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          zIndex: 1000,
          background: "white",
          padding: 15,
          borderRadius: 10,
          boxShadow: "0 0 10px rgba(0,0,0,0.3)"
        }}
      >

        <h2>Mapa Ponto Fixo</h2>

        <p><strong>Origem:</strong> São Paulo</p>

        <p><strong>Destino:</strong> Rio de Janeiro</p>

        <hr />

        <h3>Distância: {distancia} km</h3>

        <h3>Tempo: {tempo} horas</h3>

      </div>

      {/* MAPA */}
      <MapContainer
        center={[-23.00, -44.50]}
        zoom={7}
        style={{
          width: "100%",
          height: "100%"
        }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* PONTO SÃO PAULO */}
        <Marker
          position={pontoSaoPaulo}
          icon={icon}
        >
          <Popup>São Paulo</Popup>
        </Marker>

        {/* PONTO RIO DE JANEIRO */}
        <Marker
          position={pontoRio}
          icon={icon}
        >
          <Popup>Rio de Janeiro</Popup>
        </Marker>

        {/* ROTA */}
        {rota.length > 0 && (
          <Polyline
            positions={rota}
            color="blue"
            weight={5}
          />
        )}

      </MapContainer>

    </div>
  );
}