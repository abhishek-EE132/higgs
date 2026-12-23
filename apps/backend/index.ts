import express from "express";

const app = express();
app.use(express.json());

// 1. POST /api/v1/signup
app.post("/api/v1/signup", (req, res) => {

});

// 2. POST /api/v1/signin
app.post("/api/v1/signin", (req, res) => {

});

// 3. POST /api/v1/avatar
app.post("/api/v1/avatar", (req, res) => {

});

// 4. POST /api/v1/video
app.post("/api/v1/video", (req, res) => {

});

// 5. GET /api/v1/video/:videoId
app.get("/api/v1/video/:videoId", (req, res) => {

});

// 6. GET /api/v1/videos
app.get("/api/v1/videos", (req, res) => {

});

// 7. GET /api/v1/me
app.get("/api/v1/me", (req, res) => {

});

// 8. GET /api/v1/models
app.get("/api/v1/models", (req, res) => {

});

// 9. GET /api/v1/avatar/:avatarId
app.get("/api/v1/avatar/:avatarId", (req, res) => {

});

// 10. GET /api/v1/avatars
app.get("/api/v1/avatars", (req, res) => {

});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
