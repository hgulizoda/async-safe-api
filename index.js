const express = require("express");

const app = express();
app.use(express.json());

let product = {
  name: "Laptop",
  stock: 5,
};

function fakeDatabaseDelay() {
  return new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
}

app.get("/product", (req, res) => {
  res.json(product);
});

let isBeingBought = false;

app.post("/buy", async (req, res) => {
  const quantity = Number(req.body.quantity);

  if (!quantity || quantity <= 0) {
    return res.status(400).json({
      message: "Quantity must be greater than 0",
    });
  }

  if (isBeingBought) {
    return res.status(429).json({
      message: "Try again. Another buying operation is being done",
    });
  }

  isBeingBought = true;

  try {
    if (product.stock < quantity) {
      return res.status(400).json({
        message: "Not enough in the stock",
        stock: product.stock,
      });
    }

    await fakeDatabaseDelay();

    product.stock -= quantity;

    return res.json({
      message: "Successfully bought",
      stock: product.stock,
    });
  } finally {
    isBeingBought = false;
  }
});

app.post("/restock", async (req, res) => {
  const quantity = Number(req.body.quantity);

  if (!quantity || quantity <= 0) {
    return res.status(400).json({
      message: "Quantity must be greater than 0",
    });
  }

  await fakeDatabaseDelay();

  product.stock += quantity;

  return res.json({
    message: "Successfully restocked",
    stock: product.stock,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
