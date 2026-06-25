import "leaflet/dist/leaflet.css";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  Polyline
} from "react-leaflet";

// ÍCONE DOS MARCADORES
const icon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function MapaPoligono() {

  // 3 PONTOS DE DEMARCAÇÃO - Cidades diferentes
  const ponto1 = [-23.5505, -46.6333]; // São Paulo
  const ponto2 = [-22.9068, -43.1729]; // Rio de Janeiro
  const ponto3 = [-19.9167, -43.9345]; // Belo Horizonte

  // POLÍGONO
  const poligono = [ponto1, ponto2, ponto3];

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

        <h2>Mapa Polígono</h2>

        <p><strong>Ponto 1:</strong> São Paulo</p>

        <p><strong>Ponto 2:</strong> Rio de Janeiro</p>

        <p><strong>Ponto 3:</strong> Belo Horizonte</p>

      </div>

      {/* MAPA */}
      <MapContainer
        center={[-22.50, -44.50]}
        zoom={6}
        style={{
          width: "100%",
          height: "100%"
        }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* PONTO 1 - SÃO PAULO */}
        <Marker position={ponto1} icon={icon}>
          <Popup>São Paulo</Popup>
        </Marker>

        {/* PONTO 2 - RIO DE JANEIRO */}
        <Marker position={ponto2} icon={icon}>
          <Popup>Rio de Janeiro</Popup>
        </Marker>

        {/* PONTO 3 - BELO HORIZONTE */}
        <Marker position={ponto3} icon={icon}>
          <Popup>Belo Horizonte</Popup>
        </Marker>

        {/* LINHAS */}
        <Polyline
          positions={poligono}
          color="blue"
          weight={10}
        />

        {/* POLÍGONO COLORIDO */}
        <Polygon
          positions={poligono}
          pathOptions={{
            color: "red",
            fillColor: "orange",
            fillOpacity: 0.5
          }}
        >
          <Popup>Área Poligonal</Popup>
        </Polygon>

      </MapContainer>

    </div>
  );
}