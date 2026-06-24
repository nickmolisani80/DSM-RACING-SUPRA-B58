import React, { useMemo, useState } from 'react';
import { Gauge, Trophy, Map, Camera, Wrench, CalendarDays, ShieldCheck, Lock } from 'lucide-react';

const maps = [
  { name: 'Map 1', power: '747 WHP', use: 'Pump / Street', note: 'Everyday street map' },
  { name: 'Map 2', power: '847 WHP', use: 'Race', note: 'Strong event map' },
  { name: 'Map 3', power: '958+ WHP', use: 'Max Street', note: 'Public dyno sheet map' },
  { name: 'Hidden', power: 'Private', use: 'Full Calibration', note: 'Not publicly disclosed' }
];

const tracks = [
  { name: 'US 13 Dragway', city: 'Delmar, DE', type: 'NHRA / Local', focus: 'Test & Tune, DA logging' },
  { name: 'Maple Grove Raceway', city: 'Mohnton, PA', type: 'NHRA', focus: 'Street Car Takeover' },
  { name: 'Charlotte Motor Speedway', city: 'Concord, NC', type: 'NHRA / SCT', focus: 'Roll racing / 4-wide events' }
];

const runs = [
  { label: '60–130', value: '3.60 sec', source: 'Dragy' },
  { label: 'Sick Week limit', value: '9.00 ET', source: 'No cage target' },
  { label: 'Public dyno', value: '958+ WHP', source: 'Botti tuned' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const publicMaps = useMemo(() => maps.filter(m => m.name !== 'Hidden'), []);

  return (
    <div className="appShell">
      <header className="hero">
        <div>
          <p className="eyebrow">DSM Racing</p>
          <h1>Racing Command Center</h1>
          <p className="subhead">Supra maps, track notes, timeslips, Dragy screenshots, events, and build records in one place.</p>
        </div>
        <div className="heroCard">
          <Gauge size={34} />
          <span>Current Public Setup</span>
          <strong>958+ WHP</strong>
        </div>
      </header>

      <nav className="tabs">
        {[
          ['overview', 'Overview'],
          ['maps', 'Power Maps'],
          ['tracks', 'Tracks'],
          ['media', 'Timeslips']
        ].map(([id, label]) => (
          <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => setActiveTab(id)}>{label}</button>
        ))}
      </nav>

      {activeTab === 'overview' && <Overview />}
      {activeTab === 'maps' && <PowerMaps publicMaps={publicMaps} />}
      {activeTab === 'tracks' && <Tracks />}
      {activeTab === 'media' && <Media />}
    </div>
  );
}

function Overview() {
  return (
    <main className="grid">
      <section className="panel wide">
        <div className="panelTitle"><Trophy /> Key Numbers</div>
        <div className="statGrid">
          {runs.map(run => (
            <div className="stat" key={run.label}>
              <span>{run.label}</span>
              <strong>{run.value}</strong>
              <small>{run.source}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panelTitle"><Wrench /> Build Notes</div>
        <ul className="cleanList">
          <li>KLM manifold / Precision 6870 Gen 2</li>
          <li>Kelford Stage 2 cams</li>
          <li>DI + port injection + direct-port methanol</li>
          <li>Pure Stage 2 transmission</li>
          <li>DSS 1200 HP axles</li>
        </ul>
      </section>

      <section className="panel">
        <div className="panelTitle"><CalendarDays /> Next Priorities</div>
        <ul className="cleanList">
          <li>Add Dragy screenshots</li>
          <li>Add timeslip photos</li>
          <li>Add track rules by event</li>
          <li>Log weather / DA for each pass</li>
        </ul>
      </section>
    </main>
  );
}

function PowerMaps({ publicMaps }) {
  return (
    <main className="grid">
      <section className="panel wide">
        <div className="panelTitle"><ShieldCheck /> Public Map Sheet</div>
        <div className="cardRow">
          {publicMaps.map(map => <MapCard key={map.name} map={map} />)}
        </div>
      </section>
      <section className="panel wide locked">
        <div className="panelTitle"><Lock /> Private Calibration</div>
        <p>The hidden full-power calibration is intentionally not displayed on the public sheet.</p>
      </section>
    </main>
  );
}

function MapCard({ map }) {
  return (
    <article className="mapCard">
      <span>{map.name}</span>
      <strong>{map.power}</strong>
      <em>{map.use}</em>
      <p>{map.note}</p>
    </article>
  );
}

function Tracks() {
  return (
    <main className="grid">
      <section className="panel wide">
        <div className="panelTitle"><Map /> Track Database</div>
        <div className="table">
          {tracks.map(track => (
            <div className="row" key={track.name}>
              <strong>{track.name}</strong>
              <span>{track.city}</span>
              <span>{track.type}</span>
              <span>{track.focus}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Media() {
  return (
    <main className="grid">
      <section className="panel wide uploadBox">
        <div className="panelTitle"><Camera /> Timeslips / Dragy Screenshots</div>
        <p>This first version is ready for deployment. Image upload and database storage can be added next.</p>
        <div className="placeholder">Drop screenshots here in the next version</div>
      </section>
    </main>
  );
}
