import axios from 'axios';


const SERVER = process.env.REACT_APP_SERVER_URL || 'http://localhost:5000';


export async function getAlerts() {
const resp = await axios.get(`${SERVER}/api/alerts`);
return resp.data;
}


export async function postReport(payload) {
const resp = await axios.post(`${SERVER}/api/alerts/report`, payload);
return resp.data;
}


export async function postSOS(payload) {
const resp = await axios.post(`${SERVER}/api/sos`, payload);
return resp.data;
}