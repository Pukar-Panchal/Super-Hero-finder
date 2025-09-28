// import express from 'express';
// import axios from 'axios';
// import cors from 'cors';

// const app = express();

// // Allow requests from any origin
// app.use(cors());

// const API_KEY = '7ec178f11912e909d30dd3e8ca5ab47b';

// app.get('/heroes', async (req, res) => {
//   try {
//     const response = await axios.get(
//       `https://cors-anywhere.herokuapp.com/https://superheroapi.com/api/${API_KEY}/search/man`);    
//     res.json(response.data);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// const PORT = 5000;
// app.listen(PORT, () => console.log(`Proxy server running on port ${PORT}`));
