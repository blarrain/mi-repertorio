import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, 'data', 'repertorio.json');

// MIDDLEWARE
app.use(express.json());

//RUTAS
app.get('/', (req, res) => {
	res.sendFile(__dirname + '/pages/index.html');
});

app.get('/canciones', (req, res) => {
	try {
		const songs = JSON.parse(fs.readFileSync(dataPath));
		res.json(songs);
	} catch (error) {
		console.error('[Error] =>', error);
	}
});

app.post('/canciones', (req, res) => {
	try {
		const song = req.body;
		const songs = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
		songs.push(song);
		fs.writeFileSync(dataPath, JSON.stringify(songs));
		// res.send('Canción agregada al repertorio');
		res.status(201).json({ message: 'Canción agregada al repertorio' });
	} catch (error) {
		console.error('[Error] =>', error);
	}
});

app.delete('/canciones/:id', (req, res) => {
	try {
		const { id } = req.params;
		const songs = JSON.parse(fs.readFileSync(dataPath));
		const index = songs.findIndex((s) => s.id == id);
		songs.splice(index, 1);
		fs.writeFileSync(dataPath, JSON.stringify(songs));
		res.status(200).json({ message: 'Canción eliminada del repertorio' });
	} catch (error) {
		console.error('[Error] =>', error);
	}
});

app.put('/canciones/:id', (req, res) => {
	try {
		const { id } = req.params;
		const song = req.body;
		const songs = JSON.parse(fs.readFileSync(dataPath));
		const index = songs.findIndex((s) => s.id == id);
		songs[index] = song;
		fs.writeFileSync(dataPath, JSON.stringify(songs));
		res.status(200).json({ message: 'Canción modificada con éxito' });
	} catch (error) {
		console.error('[Error] =>', error);
	}
});

app.listen(3000, console.log('🟢 Server: http://localhost:3000'));
