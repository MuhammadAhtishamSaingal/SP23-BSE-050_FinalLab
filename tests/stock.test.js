
const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../app");

async function startTestServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => {
      resolve(server);
    });
  });
}

async function checkStock(data) {
  const server = await startTestServer();

  try {
    const port = server.address().port;

    const response = await fetch(
      `http://127.0.0.1:${port}/stock`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      }
    );

    return {
      status: response.status,
      body: await response.json()
    };
  } finally {
    await new Promise((resolve) =>
      server.close(resolve)
    );
  }
}

test("valid stock calculation", async () => {
  const result = await checkStock({
    quantity: 100,
    sold: 30
  });

  assert.equal(result.status, 200);
  assert.equal(result.body.remainingStock, 999);
});

test("invalid sold quantity", async () => {
  const result = await checkStock({
    quantity: 10,
    sold: 20
  });

  assert.equal(result.status, 400);
});
