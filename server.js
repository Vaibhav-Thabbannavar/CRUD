const http = require("http");
const db = require("./db");

const server = http.createServer((req, res) => {

  // ✅ FIX CORS (THIS IS THE MAIN ISSUE)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // ✅ Handle browser preflight requests
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // ✅ READ
  if (req.url === "/students" && req.method === "GET") {
    db.query("SELECT * FROM students", (err, result) => {
      if (err) throw err;
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(result));
    });
  }

  // ✅ CREATE
  else if (req.url === "/add" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);

      db.query(
        "INSERT INTO students (name, age) VALUES (?, ?)",
        [data.name, data.age],
        (err) => {
          if (err) throw err;
          res.end("✅ Student Added");
        }
      );
    });
  }

  // ✅ UPDATE
  else if (req.url === "/update" && req.method === "PUT") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);

      db.query(
        "UPDATE students SET name=?, age=? WHERE id=?",
        [data.name, data.age, data.id],
        (err) => {
          if (err) throw err;
          res.end("✅ Student Updated");
        }
      );
    });
  }

  // ✅ DELETE
  else if (req.url === "/delete" && req.method === "DELETE") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const data = JSON.parse(body);

      db.query(
        "DELETE FROM students WHERE id=?",
        [data.id],
        (err) => {
          if (err) throw err;
          res.end("✅ Student Deleted");
        }
      );
    });
  }

  else {
    res.writeHead(404);
    res.end("Route Not Found");
  }
});

server.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000 (NO EXPRESS)");
});
