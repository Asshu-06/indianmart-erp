import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Edit2, Save, X, Sparkles, RefreshCw } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { showToast } from '../../components/common/Toast';
import type { ExtractedInvoice } from '../../types';
import { formatCurrency } from '../../utils/formatters';

type Step = 'upload' | 'preview' | 'extracting' | 'review' | 'confirmed';

const MOCK_EXTRACTION: ExtractedInvoice = {
  invoiceNumber: 'INV-2024-7823',
  invoiceDate: '2024-11-08',
  supplierName: 'Agro Fresh Traders',
  customerName: 'IndianMart Store',
  items: [
    { name: 'Basmati Rice Premium', quantity: 100, unit: 'kg', unitPrice: 85, gstPercent: 5, total: 8925 },
    { name: 'Toor Dal (Split Pigeon Pea)', quantity: 50, unit: 'kg', unitPrice: 95, gstPercent: 5, total: 4987.5 },
    { name: 'MDH Garam Masala', quantity: 24, unit: 'pcs', unitPrice: 40, gstPercent: 5, total: 1008 },
  ],
  subtotal: 14250,
  taxAmount: 712.5,
  grandTotal: 14962.5,
  batchInfo: 'BTH-2024-AGF-001',
  expiryDate: '2026-01-01',
  confidence: 0.94,
};

const SUPPORTED_FORMATS = ['PDF', 'JPG', 'JPEG', 'PNG'];

const OCRPage: React.FC = () => {
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [extracted, setExtracted] = useState<ExtractedInvoice | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [edited, setEdited] = useState<ExtractedInvoice | null>(null);
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (f: File) => {
    const ext = f.name.split('.').pop()?.toUpperCase();
    if (!SUPPORTED_FORMATS.includes(ext || '')) {
      showToast.error('Unsupported format. Use PDF, JPG, JPEG or PNG.');
      return;
    }
    setFile(f);
    if (f.type.startsWith('image/')) {
      const url = URL.createObjectURL(f);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
    setStep('preview');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) handleFileSelect(f);
  };

  const startExtraction = async () => {
    setStep('extracting');
    const steps = [
      { pct: 15, msg: '📄 Reading document...' },
      { pct: 35, msg: '🔍 Running OCR scan...' },
      { pct: 55, msg: '🤖 Sending to Gemini AI...' },
      { pct: 75, msg: '📊 Extracting structured data...' },
      { pct: 90, msg: '✅ Validating fields...' },
      { pct: 100, msg: '🎉 Extraction complete!' },
    ];
    for (const s of steps) {
      await new Promise(r => setTimeout(r, 600));
      setProgress(s.pct);
      setProgressMsg(s.msg);
    }
    await new Promise(r => setTimeout(r, 400));
    setExtracted(MOCK_EXTRACTION);
    setEdited(MOCK_EXTRACTION);
    setStep('review');
  };

  const handleSave = () => {
    setStep('confirmed');
    showToast.success('Invoice data saved to records successfully!');
  };

  const reset = () => {
    setStep('upload');
    setFile(null);
    setPreviewUrl(null);
    setExtracted(null);
    setEdited(null);
    setProgress(0);
    setProgressMsg('');
    setEditMode(false);
  };

  const updateItem = (idx: number, field: string, value: string | number) => {
    if (!edited) return;
    const items = edited.items.map((item, i) => {
      if (i !== idx) return item;
      const updated = { ...item, [field]: value };
      updated.total = updated.quantity * updated.unitPrice * (1 + updated.gstPercent / 100);
      return updated;
    });
    const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const taxAmount = items.reduce((s, i) => s + i.unitPrice * i.quantity * i.gstPercent / 100, 0);
    setEdited({ ...edited, items, subtotal, taxAmount, grandTotal: subtotal + taxAmount });
  };

  const STEPS = ['Upload', 'Preview', 'Extract', 'Review', 'Confirm'];
  const stepIdx = ['upload', 'preview', 'extracting', 'review', 'confirmed'].indexOf(step);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      <PageHeader
        title="Document OCR"
        subtitle="AI-powered invoice and document extraction using Gemini"
      />

      {/* Progress Steps */}
      <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '16px 24px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0 }}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: i < stepIdx ? '#78845A' : i === stepIdx ? '#E5A02B' : '#E9DCC3',
                color: i <= stepIdx ? '#fff' : '#9d8f7e',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 700,
                transition: 'all 0.3s',
              }}>
                {i < stepIdx ? '✓' : i + 1}
              </div>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: i <= stepIdx ? '#302A24' : '#9d8f7e', fontWeight: i === stepIdx ? 600 : 400, whiteSpace: 'nowrap' }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ flex: 1, height: 2, background: i < stepIdx ? '#78845A' : '#E9DCC3', maxWidth: 80, margin: '0 4px', marginBottom: 18, transition: 'background 0.3s' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step: Upload */}
      {step === 'upload' && (
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: '2.5px dashed #E5A02B', borderRadius: 16, padding: '64px 40px',
              textAlign: 'center', cursor: 'pointer', background: '#FFFDF5',
              transition: 'background 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#FFF4DC'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = '#FFFDF5'; }}
          >
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#FFF4DC', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Upload size={32} style={{ color: '#E5A02B' }} />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#302A24', marginBottom: 8 }}>
              Upload Document
            </h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A', marginBottom: 20 }}>
              Drag & drop or click to upload a supplier invoice, purchase order, or product label
            </p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
              {SUPPORTED_FORMATS.map(fmt => (
                <span key={fmt} style={{ background: '#FFF4DC', border: '1px solid #E5A02B', borderRadius: 6, padding: '4px 10px', fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, color: '#C98219' }}>{fmt}</span>
              ))}
            </div>
            <button style={{ padding: '10px 24px', background: '#E5A02B', color: '#FFFAF0', border: 'none', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              Choose File
            </button>
            <input ref={fileInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e => { if (e.target.files?.[0]) handleFileSelect(e.target.files[0]); }} style={{ display: 'none' }} />
          </div>
          <div style={{ marginTop: 24, background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '18px 20px' }}>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24', marginBottom: 12 }}>📋 Supported Document Types</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {['Supplier Invoices', 'Purchase Invoices', 'Sales Invoices', 'Purchase Orders', 'Product Labels', 'GST Invoices'].map(d => (
                <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E5A02B', flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#513B28' }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step: Preview */}
      {step === 'preview' && file && (
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden', marginBottom: 20 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #E9DCC3', display: 'flex', alignItems: 'center', gap: 10 }}>
              <FileText size={18} style={{ color: '#E5A02B' }} />
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#302A24' }}>{file.name}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>
                  {(file.size / 1024).toFixed(1)} KB · {file.type || 'document'}
                </div>
              </div>
              <Badge variant="success" size="sm">Ready</Badge>
            </div>
            {previewUrl ? (
              <img src={previewUrl} alt="Document preview" style={{ width: '100%', maxHeight: 400, objectFit: 'contain', background: '#FFFAF0', padding: 16 }} />
            ) : (
              <div style={{ padding: '64px', textAlign: 'center', background: '#FFFAF0' }}>
                <FileText size={64} style={{ color: '#E9DCC3', marginBottom: 12 }} />
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A' }}>PDF document ready for extraction</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#9d8f7e', marginTop: 4 }}>{file.name}</div>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="secondary" onClick={reset} icon={<X size={14} />}>Cancel</Button>
            <Button variant="primary" onClick={startExtraction} icon={<Sparkles size={14} />} style={{ flex: 1 }}>
              Start AI Extraction
            </Button>
          </div>
        </div>
      )}

      {/* Step: Extracting */}
      {step === 'extracting' && (
        <div style={{ maxWidth: 480, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 16, padding: '48px 40px' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #E5A02B, #C98219)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', animation: 'spin 2s linear infinite' }}>
              <Sparkles size={36} style={{ color: '#FFFAF0' }} />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#302A24', marginBottom: 8 }}>
              AI Extracting Data
            </h3>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#78845A', marginBottom: 28 }}>
              Gemini AI is analyzing your document and extracting structured information
            </p>
            {/* Progress Bar */}
            <div style={{ height: 8, background: '#E9DCC3', borderRadius: 4, overflow: 'hidden', marginBottom: 12 }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, #E5A02B, #C98219)', borderRadius: 4, width: `${progress}%`, transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#78845A' }}>{progressMsg}</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 700, color: '#E5A02B' }}>{progress}%</span>
            </div>
            <div style={{ display: 'flex', flex: 'column', flexDirection: 'column', gap: 8 }}>
              {['OCR Text Recognition', 'Field Identification', 'Data Structuring', 'Validation'].map((s, i) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: progress >= (i + 1) * 25 ? '#d4edda' : '#FFFAF0', borderRadius: 8, transition: 'background 0.3s' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: progress >= (i + 1) * 25 ? '#78845A' : '#E9DCC3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {progress >= (i + 1) * 25 ? <span style={{ color: '#fff', fontSize: 10 }}>✓</span> : <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10, color: '#9d8f7e' }}>{i + 1}</span>}
                  </div>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: progress >= (i + 1) * 25 ? '#1a6335' : '#78845A' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step: Review */}
      {step === 'review' && extracted && edited && (
        <div>
          {/* Header Bar */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 12, padding: '14px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#d4edda', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={18} style={{ color: '#78845A' }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600, color: '#302A24' }}>Extraction Complete</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A' }}>
                  Confidence: <strong style={{ color: '#78845A' }}>{(extracted.confidence * 100).toFixed(0)}%</strong> · {file?.name}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm" onClick={reset} icon={<RefreshCw size={13} />}>New Document</Button>
              <Button variant={editMode ? 'outline' : 'secondary'} size="sm" onClick={() => setEditMode(e => !e)} icon={editMode ? <X size={13} /> : <Edit2 size={13} />}>
                {editMode ? 'Cancel Edit' : 'Edit Fields'}
              </Button>
              <Button variant="primary" size="sm" onClick={handleSave} icon={<Save size={13} />}>Save to Records</Button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Invoice Header Fields */}
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '20px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24', marginBottom: 14 }}>📋 Invoice Details</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { label: 'Invoice Number', key: 'invoiceNumber' },
                  { label: 'Invoice Date', key: 'invoiceDate', type: 'date' },
                  { label: 'Supplier Name', key: 'supplierName' },
                  { label: 'Customer Name', key: 'customerName' },
                  { label: 'Batch Info', key: 'batchInfo' },
                  { label: 'Expiry Date', key: 'expiryDate', type: 'date' },
                ].map(field => (
                  <div key={field.key}>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#78845A', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                      {field.label}
                      {!editMode && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#78845A', display: 'inline-block' }} />}
                    </div>
                    {editMode ? (
                      <input
                        type={field.type || 'text'}
                        value={(edited as any)[field.key] || ''}
                        onChange={e => setEdited({ ...edited, [field.key]: e.target.value })}
                        style={{ width: '100%', padding: '7px 10px', border: '1.5px solid #E5A02B', borderRadius: 7, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#FFF4DC', outline: 'none', boxSizing: 'border-box' }}
                      />
                    ) : (
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#302A24', background: '#FFFAF0', padding: '7px 10px', borderRadius: 7 }}>
                        {(edited as any)[field.key] || <span style={{ color: '#9d8f7e', fontStyle: 'italic' }}>Not found</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, padding: '20px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24', marginBottom: 14 }}>💰 Financial Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: 'Subtotal', value: formatCurrency(edited.subtotal || 0), highlight: false },
                  { label: 'Tax Amount (GST)', value: formatCurrency(edited.taxAmount || 0), highlight: false },
                  { label: 'Grand Total', value: formatCurrency(edited.grandTotal || 0), highlight: true },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: r.highlight ? '#FFF4DC' : '#FFFAF0', borderRadius: 10, border: r.highlight ? '1.5px solid #E5A02B' : '1px solid transparent' }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A', fontWeight: r.highlight ? 600 : 400 }}>{r.label}</span>
                    <span style={{ fontFamily: r.highlight ? "'Playfair Display', serif" : "'Poppins', sans-serif", fontSize: r.highlight ? 20 : 14, fontWeight: 700, color: r.highlight ? '#E5A02B' : '#302A24' }}>{r.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, padding: '12px 14px', background: '#d4edda', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <CheckCircle size={16} style={{ color: '#78845A' }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#1a6335', fontWeight: 600 }}>AI Confidence: {(extracted.confidence * 100).toFixed(0)}%</span>
                </div>
                <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#2d6a4f', marginTop: 4, lineHeight: 1.4 }}>
                  High confidence extraction. Please review all fields before saving to your records.
                </p>
              </div>
              <div style={{ marginTop: 10, padding: '10px 14px', background: '#fff3cd', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <AlertCircle size={14} style={{ color: '#856404' }} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#856404' }}>Unverified data will not auto-update financial records</span>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden', marginTop: 20 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #E9DCC3' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: '#302A24', margin: 0 }}>📦 Line Items</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#FFFAF0' }}>
                    {['#', 'Product Name', 'Qty', 'Unit', 'Unit Price', 'GST%', 'Total'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, fontWeight: 600, color: '#78845A', textAlign: h === '#' || h === 'Product Name' || h === 'Unit' ? 'left' : 'right', borderBottom: '1px solid #E9DCC3', textTransform: 'uppercase', letterSpacing: '0.03em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {edited.items.map((item, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FFFDF8' }}>
                      <td style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#9d8f7e', borderBottom: '1px solid #FFFAF0' }}>{i + 1}</td>
                      <td style={{ padding: '10px 14px', borderBottom: '1px solid #FFFAF0' }}>
                        {editMode ? (
                          <input value={item.name} onChange={e => updateItem(i, 'name', e.target.value)} style={{ width: '100%', padding: '5px 8px', border: '1.5px solid #E5A02B', borderRadius: 6, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#FFF4DC', outline: 'none' }} />
                        ) : (
                          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 500, color: '#302A24' }}>{item.name}</span>
                        )}
                      </td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>
                        {editMode ? (
                          <input type="number" value={item.quantity} onChange={e => updateItem(i, 'quantity', parseFloat(e.target.value) || 0)} style={{ width: 70, padding: '5px 6px', border: '1.5px solid #E5A02B', borderRadius: 6, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#FFF4DC', outline: 'none', textAlign: 'right' }} />
                        ) : (
                          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24' }}>{item.quantity}</span>
                        )}
                      </td>
                      <td style={{ padding: '10px 14px', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A', borderBottom: '1px solid #FFFAF0' }}>{item.unit}</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>
                        {editMode ? (
                          <input type="number" value={item.unitPrice} onChange={e => updateItem(i, 'unitPrice', parseFloat(e.target.value) || 0)} style={{ width: 80, padding: '5px 6px', border: '1.5px solid #E5A02B', borderRadius: 6, fontFamily: "'Poppins', sans-serif", fontSize: 12.5, background: '#FFF4DC', outline: 'none', textAlign: 'right' }} />
                        ) : (
                          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24' }}>{formatCurrency(item.unitPrice)}</span>
                        )}
                      </td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', fontFamily: "'Poppins', sans-serif", fontSize: 12.5, color: '#78845A', borderBottom: '1px solid #FFFAF0' }}>{item.gstPercent}%</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', borderBottom: '1px solid #FFFAF0' }}>
                        <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#302A24' }}>{formatCurrency(item.total)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Step: Confirmed */}
      {step === 'confirmed' && edited && (
        <div style={{ maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 16, padding: '48px 40px' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#d4edda', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <CheckCircle size={40} style={{ color: '#78845A' }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: '#302A24', marginBottom: 8 }}>
              Data Saved Successfully!
            </h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 14, color: '#78845A', marginBottom: 24 }}>
              Invoice <strong>{edited.invoiceNumber}</strong> from <strong>{edited.supplierName}</strong> has been verified and saved to your records.
            </p>
            <div style={{ background: '#FFFAF0', borderRadius: 12, padding: '16px', marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Invoice No.', value: edited.invoiceNumber },
                { label: 'Supplier', value: edited.supplierName },
                { label: 'Items', value: `${edited.items.length} products` },
                { label: 'Grand Total', value: formatCurrency(edited.grandTotal || 0) },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#78845A' }}>{r.label}</span>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 600, color: '#302A24' }}>{r.value}</span>
                </div>
              ))}
            </div>
            <Button variant="primary" onClick={reset} icon={<Upload size={14} />}>Process Another Document</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OCRPage;
