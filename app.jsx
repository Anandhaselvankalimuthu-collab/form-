import { useState } from "react";
import React, { useState } from "react";

function FormExample() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    const trimmedName = name.trim();

    // 1) Name: min 5, max 10 chars
    if (!trimmedName) {
      newErrors.name = "Name is required";
    } else if (trimmedName.length < 5) {
      newErrors.name = "Name must be at least 5 characters";
    } else if (trimmedName.length > 10) {
      newErrors.name = "Name must not exceed 10 characters";
    }

    // 2) Age required
    if (!age) {
      newErrors.age = "Date of birth is required";
    }

    // 3) Address required
    if (!address.trim()) {
      newErrors.address = "Address is required";
    }

    // 4) Mobile: exactly 10 digits
    const mobileDigits = mobile.replace(/\D/g, ""); // keep only digits
    if (!mobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (mobileDigits.length !== 10) {
      newErrors.mobile = `Mobile must be exactly 10 digits (currently ${mobileDigits.length})`;
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedData(null);
      return;
    }

    // SUCCESS - store data
    const mobileNumber = parseInt(mobile.replace(/\D/g, ""), 10);
    setSubmittedData({
      name: name.trim(),
      age,
      address: address.trim(),
      mobile: mobileNumber,
    });

    // clear form
    setName("");
    setAge("");
    setAddress("");
    setMobile("");
    setErrors({});
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.title}>User Details Form</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* NAME FIELD */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Name:</label>
            <input
              style={styles.input}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name (5-10 chars)"
            />
            {errors.name && <div style={styles.error}>{errors.name}</div>}
          </div>

          {/* AGE FIELD */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Date of Birth:</label>
            <input
              style={styles.input}
              type="date"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            {errors.age && <div style={styles.error}>{errors.age}</div>}
          </div>

          {/* ADDRESS FIELD */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Address:</label>
            <input
              style={styles.input}
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter address"
            />
            {errors.address && <div style={styles.error}>{errors.address}</div>}
          </div>

          {/* MOBILE FIELD */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Mobile Number:</label>
            <input
              style={styles.input}
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter 10-digit number"
            />
            {errors.mobile && <div style={styles.error}>{errors.mobile}</div>}
          </div>

          <button type="submit" style={styles.submitBtn}>
            Submit
          </button>
        </form>
      </div>

      {/* SUCCESS RESULT */}
      {submittedData && (
        <div style={styles.successBox}>
          <h3 style={styles.successTitle}>✓ Submitted Successfully</h3>
          <div style={styles.dataGrid}>
            <p><strong>Name:</strong> {submittedData.name}</p>
            <p><strong>DOB:</strong> {submittedData.age}</p>
            <p><strong>Address:</strong> {submittedData.address}</p>
            <p><strong>Mobile:</strong> {submittedData.mobile}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  formContainer: {
    maxWidth: "450px",
    margin: "0 auto",
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "25px",
    fontSize: "24px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontWeight: "600",
    color: "#555",
    fontSize: "14px",
  },
  input: {
    padding: "12px 15px",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "16px",
    transition: "all 0.3s ease",
    outline: "none",
  },
  inputError: {
    borderColor: "#ef4444",
    backgroundColor: "#fef2f2",
  },
  submitBtn: {
    padding: "14px",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  error: {
    color: "#dc2626",
    fontSize: "13px",
    fontWeight: "500",
    background: "#fef2f2",
    padding: "6px 10px",
    borderRadius: "4px",
    borderLeft: "3px solid #dc2626",
  },
  successBox: {
    maxWidth: "450px",
    margin: "25px auto 0",
    background: "#dcfce7",
    padding: "25px",
    borderRadius: "12px",
    border: "2px solid #22c55e",
  },
  successTitle: {
    color: "#166534",
    margin: "0 0 15px 0",
    fontSize: "20px",
  },
  dataGrid: {
    display: "grid",
    gap: "10px",
    fontSize: "15px",
  },
};

export default FormExample;