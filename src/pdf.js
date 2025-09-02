import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./pdf.css";
import logo from "./Images/logo.png";

function Pdf({ formData }) {
  const pdfRef = useRef();

  const downloadPdf = () => {
    const input = pdfRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${formData.invoiceNo || "invoice"}.pdf`);
    });
  };

  const calcTotal = () => {
    return formData.items.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0).toFixed(2);
  };

  return (
    <div>
      {/* Invoice UI */}
      <div className="Pdf" ref={pdfRef}>
        {/* Header */}
        <h2><span>Welcome To The Royal Brand Aluminium</span></h2>
        {/* full background image */}
        <img src={logo} alt="Background Logo" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.1, width: "80%", height: "80%", zIndex: -1 }} />

        {/* Logo */}
        <div className="image">
          <img src={logo} alt="Company Logo" style={{ width: "120px", height: "120px", float: "right" }} />
        </div>

        {/* Client Info */}
        <table border="1" className="client" cellPadding="10" cellSpacing="0" style={{ width: "100%", marginBottom: "20px" }}>
          <tbody>
            <tr>
              <td><strong>Invoice Number:</strong> {formData.invoiceNo}</td>
              <td><strong>Date:</strong> {formData.date}</td>
            </tr>
            <tr>
              <td><strong>Bill To:</strong> {formData.name}</td>
              <td><strong>Address:</strong> {formData.address}</td>
            </tr>
            <tr>
              <td><strong>Phone:</strong> {formData.phone}</td>
              <td><strong>Email:</strong> {formData.email}</td>
            </tr>
          </tbody>
        </table>

        {/* Items Table */}
        <table border="1" className="items" cellPadding="10" cellSpacing="0" style={{ width: "100%", marginBottom: "20px" }}>
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Description</th>
              <th>Width (in)</th>
              <th>Height (in)</th>
              <th>Sq.ft</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {formData.items.map((item, index) => (
              <tr key={index}>
                <td>{item.srNo}</td>
                <td>{item.description}</td>
                <td>{item.width}</td>
                <td>{item.height}</td>
                <td>{item.sqft}</td>
                <td>{item.qty}</td>
                <td>{item.price}</td>
                <td>{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h5 className="total">Total Amount: {calcTotal()}</h5>
        <div className="royal">
          <h5>For Royal Brand Aluminium</h5>
          <h5>Abid bhai</h5>
          <h5>Mo: 9924896841</h5>
        </div>
        {/* Footer */}
        <div className="pdf-footer-down">
        <div className="pdf-footer-first">
          <div className="info">Email : royalbrandalu.2025@gmail.com</div>
          <div className="info"> Phone : +91 99248 96841</div>
        </div>
        <div className="pdf-footer-last">Thank you for your business!
        </div>

        </div>
      </div>

      {/* Download Button */}
      <button style={{ marginTop: "20px", padding: "10px 20px", backgroundColor: "blue", color: "white", borderRadius: "5px", cursor: "pointer" }} onClick={downloadPdf}>
        Download Invoice
      </button>
    </div>
  );
}

export default Pdf;
