const http = require("http");

const PORT = process.env.PORT || 3000;

let students = [{ id: 1, name: "Aarav", age: 20 }];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) return reject(new Error("Empty request body"));
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const cleanUrl = url.split("?")[0];

  // GET /students
  if (method === "GET" && cleanUrl === "/students") {
    return sendJson(res, 200, students);
  }

  // POST /students
  if (method === "POST" && cleanUrl === "/students") {
    try {
      const data = await parseBody(req);
      if (!data.name || typeof data.age !== "number") {
        return sendJson(res, 400, { error: "Invalid data: name (string) and age (number) are required" });
      }
      const newStudent = {
        id: Date.now(),
        name: data.name,
        age: data.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // PUT /students/:id
  if (method === "PUT" && cleanUrl.startsWith("/students/")) {
    const id = Number(cleanUrl.split("/")[2]);
    if (Number.isNaN(id)) {
      return sendJson(res, 400, { error: "Invalid student ID" });
    }
    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJson(res, 404, { error: "Student not found" });
    }
    try {
      const data = await parseBody(req);
      if (data.name !== undefined) student.name = data.name;
      if (data.age !== undefined) {
        if (typeof data.age !== "number") {
          return sendJson(res, 400, { error: "age must be a number" });
        }
        student.age = data.age;
      }
      return sendJson(res, 200, student);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // DELETE /students/:id
  if (method === "DELETE" && cleanUrl.startsWith("/students/")) {
    const id = Number(cleanUrl.split("/")[2]);
    if (Number.isNaN(id)) {
      return sendJson(res, 400, { error: "Invalid student ID" });
    }
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJson(res, 404, { error: "Student not found" });
    }
    students.splice(index, 1);
    return sendJson(res, 200, { message: "Student deleted" });
  }

  // Unrecognized route
  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`CRUD server running at http://localhost:${PORT}`);
});
