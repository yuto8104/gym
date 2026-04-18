const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const bookings = [];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/booking", (req, res) => {
  const { name, date, time, course, note } = req.body;

  if (!name || !date || !time || !course) {
    return res.status(400).json({
      success: false,
      message: "名前・日付・時間・コースは必須です。"
    });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    date,
    time,
    course,
    note: note || "",
    status: "予約済み",
    createdAt: new Date().toLocaleString("ja-JP")
  };

  bookings.push(newBooking);

  return res.json({
    success: true,
    message: "予約を受け付けました。",
    booking: newBooking
  });
});

app.get("/bookings", (req, res) => {
  res.json({
    success: true,
    bookings
  });
});

app.patch("/bookings/:id/complete", (req, res) => {
  const bookingId = Number(req.params.id);
  const targetBooking = bookings.find((booking) => booking.id === bookingId);

  if (!targetBooking) {
    return res.status(404).json({
      success: false,
      message: "予約が見つかりません。"
    });
  }

  targetBooking.status = "来店完了";

  return res.json({
    success: true,
    message: "来店完了に更新しました。",
    booking: targetBooking
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "gym.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
});