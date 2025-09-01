import axios from "axios";

const API_URL = "https://qzzrpc2dq0.execute-api.ap-south-1.amazonaws.com/dev/add-patient";

const addPatient = async (patientData) => {
  try {
    const response = await axios.post(API_URL, patientData, {
      headers: {
        "Content-Type": "application/json"
      }
    });
    console.log("Response:", response.data);
  } catch (error) {
    console.error("Error adding patient:", error);
  }
};

export default addPatient;
