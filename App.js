import React, { useState } from 'react';

const tripData = [
  { date: '15 Aug', title: 'Lorient — Chegada', origin: 'Centre-ville, Lorient', hotel: 'Hypercentre (Booking)', type: 'Chegada', notes: ['Check-in e descanso', 'Passeio leve no centro / marina La Base se houver tempo'], stops: [] },
  { date: '16 Aug', title: 'Saint-Malo — Cidade Murada', origin: 'Centre-ville, Lorient', hotel: 'Otonali (Booking)', type: 'Cidade Histórica', notes: ['Saída de Lorient às 08:00 (carro).', 'Estacionar perto de Quai Duguay-Trouin.'], stops: [ { name: 'Fort National', addr: '60 Chaussée du Sillon, 35400 Saint-Malo' }, { name: 'Plage de l’Eventail', addr: 'Plage de l’Eventail, Saint-Malo' }, { name: 'Les Remparts de Saint-Malo', addr: 'Intra-Muros, Saint-Malo' }, { name: 'Môle des Noires', addr: 'Môle des Noires, Saint-Malo' } ] },
  { date: '17 Aug', title: 'Mont-Saint-Michel', origin: '8 Place Duguesclin, 35400 Saint-Malo', hotel: '— (bate-volta)', type: 'Patrimônio Mundial', notes: ['Saída às 09:00 (~1h de carro).', 'Estacione no P8/P9 e pegue o shuttle gratuito.'], stops: [ { name: 'Méandres & Polder Tesnière', addr: 'Polder de la Caserne, 50170 Le Mont-Saint-Michel' }, { name: 'Passerelle du Mont-Saint-Michel', addr: 'Passerelle, 50170 Le Mont-Saint-Michel' } ] },
  { date: '18–21 Aug', title: 'Île de Groix', origin: '7 Rue du Général de Gaulle, 56590 Groix', hotel: 'Hôtel de la Marine', type: 'Praia & Natureza', notes: ['Ferry Lorient → Groix às 09:00.', 'Deslocamentos a pé ou bicicleta.'], stops: [ { name: 'Port-Tudy', addr: 'Port-Tudy, 56590 Groix' }, { name: 'Feu du Môle', addr: 'Feu du Môle, Port-Tudy, Groix' }, { name: 'Plage d’Héno', addr: 'Plage d\'Héno, Groix' }, { name: 'Port-Lay', addr: 'Port-Lay, Groix' }, { name: 'Falésias de Pen Men', addr: 'Falaises de Pen Men, Groix' }, { name: 'Farol de Pen Men', addr: 'Phare de Pen Men, Groix' }, { name: 'Plage des Grands Sables', addr: 'Plage des Grands Sables, Groix' }, { name: 'Plage de Sable Rouge', addr: 'Plage du Sable Rouge, Groix' }, { name: 'Pointe des Chats', addr: 'Pointe des Chats, Groix' }, { name: 'Plage des Grenats', addr: 'Plage des Grenats, Groix' }, { name: 'Plage de Poullioresc', addr: 'Plage de Poullioresc, Groix' } ] },
  { date: '22 Aug', title: 'Retorno', origin: '7 Rue du Général de Gaulle, 56590 Groix', hotel: '—', type: 'Retorno', notes: ['Ferry 09:00 Groix → Lorient.', 'Trem Lorient → Paris 10:30.'], stops: [] }
];

const MapEmbed = ({ origin, destination, mode }) => {
  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_KEY || process.env.REACT_APP_GOOGLE_MAPS_KEY ;
  const url = `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&mode=${mode}`;
  return <iframe title={`${destination}-${mode}`} width="100%" height="300" loading="lazy" allowFullScreen src={url} />;
};

export default function App() {
  const [selectedDay, setSelectedDay] = useState(null);
  const [filter, setFilter] = useState('Todos');
  const filteredTrips = tripData.filter(day => filter === 'Todos' || day.type === filter);
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Roteiro Interativo — Bretanha 2025</h1>
      <div className="mb-4">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border p-2 rounded">
          <option>Todos</option><option>Chegada</option><option>Cidade Histórica</option><option>Patrimônio Mundial</option><option>Praia & Natureza</option><option>Retorno</option>
        </select>
      </div>
      {filteredTrips.map((day, index) => (
        <div key={index} className="mb-4 border rounded-xl p-4 shadow hover:shadow-lg transition cursor-pointer" onClick={() => setSelectedDay(selectedDay === index ? null : index)}>
          <h2 className="text-lg font-semibold">{day.date} — {day.title}</h2>
          <p className="text-sm text-gray-600">Base: {day.hotel} ({day.type})</p>
          {selectedDay === index && (
            <div className="mt-3 space-y-3">
              <ul className="list-disc list-inside text-sm">{day.notes.map((note, i) => (<li key={i}>{note}</li>))}</ul>
              {day.stops.length > 0 ? (day.stops.map((stop, i) => (
                <div key={i} className="border-t pt-2">
                  <p className="font-medium">{stop.name}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <MapEmbed origin={day.origin} destination={stop.addr} mode="walking" />
                    <MapEmbed origin={day.origin} destination={stop.addr} mode="driving" />
                  </div>
                </div>
              ))) : (<p className="text-sm italic text-gray-500">Sem paradas definidas</p>)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
