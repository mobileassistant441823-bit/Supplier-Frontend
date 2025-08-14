import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';

const steps = [
  'Company Details',
  'Bank & Contact Info',
  'Contact Details',
  'Documents',
  'Preview Details',
];

const Application = () => {
  const [step, setStep] = useState(0);
  const [areaOptions, setAreaOptions] = useState([]);
  const [formData, setFormData] = useState({
    companyName: '',
    Address: '',
    registrationNumber: '',
    bankName: '',
    accountNumber: '',
    ifsc: '',
    branchName: '',
    mobile: '',
    email: '',
    pincode: '',
    state: '',
    district: '',
    area: '',
    contactName: '',
    contactEmail: '',
    documents: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
    if (name === 'pincode' && value.length === 6) {
      fetchPincodeData(value);
    }
  };

  const fetchPincodeData = async (pincode) => {
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const data = await res.json();
      if (data[0].Status === 'Success' && data[0].PostOffice?.length) {
        const postOffices = data[0].PostOffice;
        setAreaOptions(postOffices);
        const { District, State } = postOffices[0];
        setFormData((prev) => ({
          ...prev,
          district: District,
          state: State,
          area: '',
        }));
      } else {
        setAreaOptions([]);
        setFormData((prev) => ({
          ...prev,
          district: '',
          state: '',
          area: '',
        }));
        alert('Invalid or not found pincode');
      }
    } catch (err) {
      console.error('Error fetching pincode data:', err);
    }
  };

  const goToStep = (idx) => setStep(idx);
  const nextStep = () => step < steps.length - 1 && setStep(step + 1);
  const prevStep = () => step > 0 && setStep(step - 1);

  const renderForm = () => {
    switch (step) {
      case 0:
        return (
          <div className="row g-3">
            {/* Company Details */}
            <div className="col-md-6">
              <label className="form-label">Company Name</label>
              <input type="text" className="form-control" name="companyName" value={formData.companyName} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Company Address</label>
              <input type="text" className="form-control" name="Address" value={formData.Address} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Mobile</label>
              <input type="tel" className="form-control" name="mobile" maxLength="10" value={formData.mobile} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <label className="form-label">Pincode</label>
              <input type="text" className="form-control" name="pincode" maxLength="6" value={formData.pincode} onChange={handleChange} />
            </div>
            <div className="col-md-4">
              <label className="form-label">State</label>
              <input type="text" className="form-control" name="state" value={formData.state} readOnly />
            </div>
            <div className="col-md-4">
              <label className="form-label">District</label>
              <input type="text" className="form-control" name="district" value={formData.district} readOnly />
            </div>
            <div className="col-md-4">
              <label className="form-label">Area</label>
              <select className="form-select" name="area" value={formData.area} onChange={handleChange}>
                <option value="">Select Area</option>
                {areaOptions.map((po) => (
                  <option key={po.Name} value={po.Name}>{po.Name}</option>
                ))}
              </select>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="row g-3">
            {/* Bank Info */}
            <div className="col-md-6">
              <label className="form-label">Bank Name</label>
              <input type="text" className="form-control" name="bankName" value={formData.bankName} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Account Number</label>
              <input type="text" className="form-control" name="accountNumber" value={formData.accountNumber} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">IFSC Code</label>
              <input type="text" className="form-control" name="ifsc" value={formData.ifsc} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Branch Name</label>
              <input type="text" className="form-control" name="branchName" value={formData.branchName} onChange={handleChange} />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="row g-3">
            {/* Contact */}
            <div className="col-md-6">
              <label className="form-label">Contact Name</label>
              <input type="text" className="form-control" name="contactName" value={formData.contactName} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Contact Email</label>
              <input type="email" className="form-control" name="contactEmail" value={formData.contactEmail} onChange={handleChange} />
            </div>
          </div>
        );
      case 3:
        return (
          <>
            {/* Documents */}
            <div className="mb-3">
              <label className="form-label">Upload Documents</label>
              <input type="file" className="form-control" name="documents" onChange={handleChange} />
            </div>
            {formData.documents && (
              <div className="alert alert-secondary mt-2">File: {formData.documents.name}</div>
            )}
          </>
        );
      case 4:
        return (
          <>
            <h5 className="mb-4">Review Your Information</h5>
            <div className="row g-3">
              {[
                { label: 'Company Name', value: formData.companyName, icon: '🏢' },
                { label: 'Address', value: formData.Address, icon: '📍' },
                { label: 'Bank Name', value: formData.bankName, icon: '🏦' },
                { label: 'Account Number', value: formData.accountNumber, icon: '💳' },
                { label: 'IFSC', value: formData.ifsc, icon: '🏛️' },
                { label: 'Branch', value: formData.branchName, icon: '🏦' },
                { label: 'Mobile', value: formData.mobile, icon: '📱' },
                { label: 'Email', value: formData.email, icon: '📧' },
                { label: 'Pincode', value: formData.pincode, icon: '📌' },
                { label: 'State', value: formData.state, icon: '🌍' },
                { label: 'District', value: formData.district, icon: '📌' },
                { label: 'Area', value: formData.area, icon: '🌆' },
                { label: 'Document', value: formData.documents?.name || 'None', icon: '📄' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="col-md-6">
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex align-items-center gap-3">
                      <div style={{ fontSize: '1.8rem', width: '40px', textAlign: 'center' }}>{icon}</div>
                      <div>
                        <h6 className="mb-1">{label}</h6>
                        <p className="mb-0 text-truncate" title={value}>{value || '-'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        );
      default:
        return null;
    }
  };
// background:'linear-gradient(90deg, #99cfe0 30%, #fff 100%)'
  return (
    <div style={{ minHeight: '100vh', color: '#333', padding: '40px 20px', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="text-center mb-4">
          <h3 className="fw-bold" style={{ fontFamily: "'Caveat', cursive", fontSize: '30px', fontWeight: 700 ,color:'black'}}>Application Form</h3>
          <h6 style={{
  background: 'linear-gradient(135deg, #10319c 40%, #ff4d97 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
}}>
  {steps[step]}
</h6>
        </div>

        <div className="progress-line-container mb-5">
          <div className="truck-icon" style={{ left: `${(step / (steps.length - 1)) * 100}%` }}>
            <img src='/Assets/truck1.png' alt="Truck" className="truck-img" />
          </div>
          <div className="progress-line-bg" />
          <div className="progress-line-fill" style={{ width: `${(step / (steps.length - 1)) * 100}%` }} />
          <div className="progress-dots">
            {steps.map((label, i) => {
              const isActive = i === step;
              const isCompleted = i < step;
              return (
                <div key={i} className={`progress-dot ${isActive ? 'active' : isCompleted ? 'completed' : ''}`} onClick={() => goToStep(i)} title={label}>
                  {i + 1}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card shadow-sm" style={{ background: 'rgba(255, 227, 213, 0.5) 50%)', padding: '20px', borderRadius: '8px' }}>
          {renderForm()}
          <div className="d-flex justify-content-between mt-4">
            <button className="btn btn-outline-secondary" onClick={prevStep} disabled={step === 0}>Previous</button>
            <button className="btn btn-primary" onClick={() => (step === steps.length - 1 ? alert('Application submitted! 🎉') : nextStep())}>{step === steps.length - 1 ? 'Submit' : 'Next'}</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .progress-line-container {
          position: relative;
          height: 60px;
          margin: 40px 0 60px;
        }
       .truck-icon {
  position: absolute;
  bottom: 50px; /* slightly above the progress bar */
  transform: translateX(-50%);
  transition: left 0.6s ease-in-out; /* smooth horizontal movement */
  z-index: 4;
}

.truck-img {
  height: 40px;
  width: auto;
  /* no animation, just static image sliding horizontally */
}

        .progress-line-bg {
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 6px;
          background: #ddd;
          border-radius: 3px;
          transform: translateY(-50%);
          z-index: 1;
        }
        .progress-line-fill {
          position: absolute;
          top: 50%;
          left: 0;
          height: 6px;
          background: linear-gradient(135deg, #10319c 40%, #ff4d97 100%);
          border-radius: 3px;
          transform: translateY(-50%);
          transition: width 0.4s ease;
          z-index: 2;
        }
        .progress-dots {
          display: flex;
          justify-content: space-between;
          position: relative;
          top: 50%;
          transform: translateY(-50%);
          z-index: 3;
        }
        .progress-dot {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #eee;
          color: #999;
          font-weight: 600;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #ccc;
          cursor: pointer;
          transition: all 0.3s;
        }
        .progress-dot.completed {
          background: #10319c;
          border-color: transparent;
          color: white;
          box-shadow: 0 0 8px rgba(1,115,116,0.7);
        }
        .progress-dot.active {
          background: #ff4d97;
          border-color: #10319c;
          color: white;
          transform: scale(1.3);
          box-shadow: 0 0 12px rgba(255,106,0,0.9);
        }
        .min-w-250 { min-width: 250px; }
        .text-truncate {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
      `}</style>
    </div>
  );
};

export default Application;
