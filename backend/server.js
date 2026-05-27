const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    _id: "1",
    name: "Truong Viet Hoang",
    age: 20,
    email: "truongviethoang949@gmail.com",
    address: "Ha Noi",
  },
];

app.get("/", (req, res) => {
  res.send("Backend đang chạy!");
});

app.get("/api/users", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const search = (req.query.search || "").toLowerCase();

  let filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search) ||
      u.email.toLowerCase().includes(search) ||
      (u.address || "").toLowerCase().includes(search),
  );

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  res.json({ page, limit, total, totalPages, data });
});

app.post("/api/users", (req, res) => {
  const { name, age, email, address } = req.body;

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ error: "Tên phải có ít nhất 2 ký tự" });
  }

  if (age === undefined || Number(age) < 0) {
    return res.status(400).json({ error: "Tuổi phải >= 0" });
  }

  if (!email || !email.includes("@") || !email.includes(".")) {
    return res.status(400).json({ error: "Email không hợp lệ" });
  }

  const newUser = {
    _id: Date.now().toString(),
    name: name.trim(),
    age: Number(age),
    email: email.trim(),
    address: address ? address.trim() : "",
  };

  users.push(newUser);

  res.status(201).json({
    message: "Tạo người dùng thành công",
    data: newUser,
  });
});

app.put("/api/users/:id", (req, res) => {
  const { id } = req.params;
  const index = users.findIndex((u) => u._id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Không tìm thấy người dùng" });
  }

  const { name, age, email, address } = req.body;

  users[index] = {
    ...users[index],
    name: name.trim(),
    age: Number(age),
    email: email.trim(),
    address: address ? address.trim() : "",
  };

  res.json({
    message: "Cập nhật người dùng thành công",
    data: users[index],
  });
});

app.delete("/api/users/:id", (req, res) => {
  const { id } = req.params;
  const oldLength = users.length;

  users = users.filter((u) => u._id !== id);

  if (users.length === oldLength) {
    return res.status(404).json({ error: "Không tìm thấy người dùng" });
  }

  res.json({ message: "Xóa người dùng thành công" });
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
