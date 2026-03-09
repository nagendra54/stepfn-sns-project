require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { SFNClient, StartExecutionCommand } = require("@aws-sdk/client-sfn");

const app = express();
app.use(cors());
app.use(express.json());

const client = new SFNClient({
  region: process.env.AWS_REGION
});

app.post("/send", async (req, res) => {
  try {
    let { phoneNumber, message } = req.body;

    if (!phoneNumber || !message) {
      return res.status(400).json({
        success: false,
        error: "Phone number and message are required"
      });
    }

    if (!phoneNumber.startsWith("+")) {
      phoneNumber = "+91" + phoneNumber.replace(/^0+/, "");
    }

    const params = {
      stateMachineArn: process.env.STATE_MACHINE_ARN,
      input: JSON.stringify({
        phoneNumber,
        message
      })
    };

    console.log("Sending SMS to:", phoneNumber);

    const command = new StartExecutionCommand(params);
    const response = await client.send(command);

    res.json({
      success: true,
      executionArn: response.executionArn
    });

  } catch (error) {
    console.error("Error starting execution:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000 🚀");
});