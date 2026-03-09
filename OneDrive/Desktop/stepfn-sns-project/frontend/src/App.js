import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendSMS = async () => {
    if (!phone || !message) {
      toast.error("Please fill all fields ❌");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("http://localhost:5000/send", {
        phoneNumber: phone,
        message: message,
      });

      console.log(response.data);

      toast.success("SMS Sent Successfully 🚀");
      setPhone("");
      setMessage("");
    } catch (error) {
      console.error(error);
      toast.error("Failed to send SMS ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h2>Send SMS using Step Function</h2>

        <input
          type="text"
          placeholder="Enter Mobile Number (+91XXXXXXXXXX)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <textarea
          placeholder="Enter Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendSMS} disabled={loading}>
          {loading ? "Sending..." : "Send SMS"}
        </button>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;