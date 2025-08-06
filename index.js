const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());
const bodyParser = require('body-parser');
app.use(bodyParser.json());

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Configure multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });
////////////////////////////////////////////////////////////////////////////////////////////////

// apis

app.get('/getcomment', (req, res) => {
    res.json({
        "postId": 1,
        "id": 1,
        "name": "id labore ex et quam laborum",
        "email": "Eliseo@gardner.biz",
        "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium"
    });
});


app.put('/user/:id', (req, res) => {
    const id = req.params.id;
    const { name } = req.body;

    // Simulate update
    res.json({ message: `User with ID ${id} updated to name ${name}` });
});


app.delete('/user/:id', (req, res) => {
    const id = req.params.id;
    // Simulate deletion
    res.json({ message: `User with ID ${id} deleted.` });
});



// ✅ SINGLE working upload route
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    console.log('Uploaded File:', req.file);

    res.json({
        message: 'File uploaded successfully!',
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`
    });
});


app.get('/download/:filename', (req, res) => {
    const file = path.join(__dirname, 'uploads', req.params.filename);
    res.download(file);
});
app.get('/getuser/:id', (req, res) => {
    const id = req.params.id;
    res.json({ name: 'Aasim', id: id });
});



app.post('/user', (req, res) => {
    const { name, id } = req.body;
    console.log('Received:', req.body);

    // Simulate saving and return confirmation
    res.json({ message: `User ${name} with ID ${id} saved.` });
});





// app.get('/image-meta/:filename', (req, res) => {
//     const file = path.join(__dirname, 'uploads', req.params.filename);
//     res.download(file);
// });

app.get('/image-meta/:filename', (req, res) => {
    const file = path.join(__dirname, 'uploads', req.params.filename);
    res.sendFile(file); // ⬅️ sends image directly with correct MIME type
});

// app.get('/download/:filename', (req, res) => {
//     const filename = req.params.filename;
//     const filePath = path.join(uploadDir, filename);

//     // Check if file exists
//     if (!fs.existsSync(filePath)) {
//         return res.status(404).json({ message: 'File not found.' });
//     }

//     res.download(filePath, filename, (err) => {
//         if (err) {
//             console.error('Download error:', err);
//             res.status(500).json({ message: 'Error downloading file.' });
//         }
//     });
// });


// Start server
 
const server = app.listen(3000, () => {
    console.log('Server running on port 3000');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
