
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

//Routes
app.get('/', (req, res) => res.render('pages/home.ejs'));
app.get('/dashboard', (req, res) => res.render('pages/dashboard.ejs'));
app.get('/report', (req, res) => res.render('pages/report.ejs'));



import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Report from './pages/Report';


export default function App() {
return (
<div style={{ fontFamily: 'Arial, sans-serif' }}>
<nav style={{ padding: 12, background: '#0b5cff', color: 'white' }}>
<Link to="/" style={{ color: 'white', marginRight: 12 }}>Home</Link>
<Link to="/dashboard" style={{ color: 'white', marginRight: 12 }}>Dashboard</Link>
<Link to="/report" style={{ color: 'white' }}>Report</Link>
</nav>
<main style={{ padding: 16 }}>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/report" element={<Report />} />
</Routes>
</main>
</div>
);
}