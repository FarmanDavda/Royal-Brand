import React, { useState } from "react";
import "./form.css";

function QuotationForm({ onSubmitData }) {
    const [formData, setFormData] = useState({
        invoiceNo: "",
        date: new Date().toLocaleDateString(),
        name: "",
        address: "",
        phone: "",
        email: "",
        items: [
            { srNo: 1, description: "", width: 0, height: 0, sqft: 0, qty: 1, price: 0, amount: 0 }
        ],
    });

    // input fields change (customer info)
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // items change
    const handleItemChange = (index, e) => {
  const { name, value } = e.target;
  const newItems = [...formData.items];
  newItems[index][name] = value;

  const sqft = parseFloat(newItems[index].sqft) || 0;
  const qty = parseInt(newItems[index].qty) || 0;
  const price = parseFloat(newItems[index].price) || 0;

  let amount = 0;

  if (sqft > 0) {
    amount = sqft *  price; // agar sqft hai to use karo
  } else if (qty > 0) {
    amount = price * qty; // agar sqft nahi hai par qty hai
  } else {
    amount = price; // agar sirf price hai
  }

  newItems[index].amount = amount.toFixed(2);

  setFormData({ ...formData, items: newItems });
};


    // new row add karna
    const addRow = () => {
        setFormData({
            ...formData,
            items: [
                ...formData.items,
                { srNo: formData.items.length + 1, description: "", width: 0, height: 0, sqft: 0, qty: 1, price: 0, amount: 0 }
            ],
        });
    };

    // submit
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmitData(formData); // ✅ parent ko data bhejna
    };

    return (
        <div>
            <h2>Invoice Form</h2>
            <form onSubmit={handleSubmit} className="QuotationForm">
                <div className="row1">
                    <input type="text" name="invoiceNo" placeholder="Invoice No" value={formData.invoiceNo} onChange={handleChange} />
                    <input type="text" name="name" placeholder="Customer Name" value={formData.name} onChange={handleChange} />
                    <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />

                </div>

                <div className="row2">

                    <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
                    <input type="text" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                </div>
                <h3>Items</h3>
                {formData.items.map((item, index) => (
                    <div key={index} style={{ marginBottom: "10px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
                        <div className="row2">
                            <input type="number" name="srNo" placeholder="Sr No" value={item.srNo} onChange={(e) => handleItemChange(index, e)} />
                            <input type="text" name="description" placeholder="Description" value={item.description} onChange={(e) => handleItemChange(index, e)} />
                        </div>
                        <div className="row1">
                            <input type="number" name="width" placeholder="Width (in)" value={item.width} onChange={(e) => handleItemChange(index, e)} />
                            <input type="number" name="height" placeholder="Height (in)" value={item.height} onChange={(e) => handleItemChange(index, e)} />
                            <input
                                type="text"
                                name="sqft"
                                placeholder="Sq.ft"
                                value={item.sqft}
                                onChange={(e) => handleItemChange(index, e)}
                            />
                        </div>
                        <div className="row1">
                            <input type="number" name="qty" placeholder="Qty" value={item.qty} onChange={(e) => handleItemChange(index, e)} />
                            <input type="number" name="price" placeholder="Price" value={item.price} onChange={(e) => handleItemChange(index, e)} />
                            <input type="text" name="amount" placeholder="Amount" value={item.amount} readOnly />
                        </div>
                        <hr></hr>
                    </div>
                ))}

                <button type="button" onClick={addRow}>+ Add Row</button>
                <br /><br />
                <button type="submit">Generate PDF Preview</button>
            </form>
        </div>
    );
}

export default QuotationForm;
