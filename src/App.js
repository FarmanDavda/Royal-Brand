import React, { useState } from "react";
import QuotationForm from "./form";
import Pdf from "./pdf";

function App() {
  const [formData, setFormData] = useState(null);

  return (
    <div>
      <QuotationForm onSubmitData={setFormData} />
      {formData && <Pdf formData={formData} />}
    </div>
  );
}

export default App;
