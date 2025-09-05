import axios from 'axios';

export function fetchIPOs() {
  return axios.get(`https://ipo-backend-iep0.onrender.com/api/ipos`);
}
