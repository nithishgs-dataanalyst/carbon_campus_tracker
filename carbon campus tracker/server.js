const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect("mongodb+srv://nithish:kumar@cluster0.xxxxx.mongodb.net/campusCarbon?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const CarbonSchema = new mongoose.Schema({
    university: String,
    vehicleDistance: Number,
    electricityUsage: Number,
    wasteAmount: Number,
    foodType: String,
    totalEmission: Number,
    createdAt: { type: Date, default: Date.now }
});

const Carbon = mongoose.model("Carbon", CarbonSchema);

// Calculate API
app.post("/calculate", async (req, res) => {

    const { university, vehicleDistance, electricityUsage, wasteAmount, foodType } = req.body;

    const vehicleEmission = vehicleDistance * 0.21;
    const electricityEmission = electricityUsage * 0.5;
    const wasteEmission = wasteAmount * 0.3;
    const foodEmission = foodType === "nonveg" ? 2 : 1;

    const total = vehicleEmission + electricityEmission + wasteEmission + foodEmission;

    const newData = new Carbon({
        university,
        vehicleDistance,
        electricityUsage,
        wasteAmount,
        foodType,
        totalEmission: total
    });

    await newData.save();

    res.json({
        message: "Calculation successful",
        totalEmission: total
    });
});

// Dashboard data
app.get("/dashboard", async (req, res) => {
    const data = await Carbon.find();
    res.json(data);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});