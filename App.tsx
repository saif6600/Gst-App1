
import React, { useState, useEffect } from 'react';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import Login from './components/Login';
import { InvoiceData } from './types';

const INITIAL_STATE: InvoiceData = {
  seller: {
    name: 'Rohit Dadarao Pawar',
    title: 'Civil Engineer & Govt. Reg. Contractor',
    mobile: '9765905308 / 9021827790',
    address: 'At. Post Burude, Tal.Ajara, Near Vidhya Mandir.',
    gstin: '27CYEPP1895A1ZC',
    pan: 'CYEPP1895A',
    bankName: 'State Bank of India',
    accountNo: '37659053081',
    branchIfsc: 'SBIN0001234',
  },
  buyer: {
    name: 'Bharat Electricals Contractors & Mfg Pvt Ltd',
    address: 'Plot NO H 1/2 Kupwad, MIDC Kupwad, Sangli',
    gstin: '27AACCB7172P1Z5',
    pan: 'AACCB7172P',
    state: 'Maharashtra',
    stateCode: '27',
  },
  details: {
    invoiceNo: '2',
    dated: new Date().toLocaleDateString('en-IN'),
    deliveryNote: '',
    paymentTerms: 'Cash/Credit',
    supplierRef: '',
    otherRef: '',
    buyerOrderNo: '',
    buyerOrderDate: '',
    despatchThrough: '',
    destination: '',
  },
  items: [
    {
      id: '1',
      description: 'Sub Contract Receipts',
      hsnSac: '',
      quantity: 1,
      unit: '',
      rate: 0,
      amount: 0,
    }
  ],
  gstRate: 9,
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(INITIAL_STATE);
  const [view, setView] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    // Check session on mount
    const auth = sessionStorage.getItem('is_pawar_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }

    const saved = localStorage.getItem('pawar_invoice_draft_v3');
    if (saved) {
      try {
        setInvoiceData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved draft");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('pawar_invoice_draft_v3', JSON.stringify(invoiceData));
  }, [invoiceData]);

  const handlePrint = () => {
    window.print();
  };

  const handleLogout = () => {
    sessionStorage.removeItem('is_pawar_auth');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <nav className="bg-white border-b sticky top-0 z-50 no-print px-4 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-indigo-700 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200">
               <span className="text-white font-black text-2xl">P</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black text-slate-800 leading-tight">Pawar GST Invoicer</h1>
              <p className="text-xs text-indigo-600 font-bold uppercase tracking-widest">Premium A4 Solutions</p>
            </div>
          </div>
          
          <div className="flex space-x-2 sm:space-x-4">
            <button 
              type="button"
              onClick={() => setView('edit')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                view === 'edit' 
                  ? 'bg-indigo-700 text-white shadow-xl shadow-indigo-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
              }`}
            >
              Form
            </button>
            <button 
              type="button"
              onClick={() => setView('preview')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                view === 'preview' 
                  ? 'bg-indigo-700 text-white shadow-xl shadow-indigo-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
              }`}
            >
              Preview
            </button>
            {view === 'preview' && (
              <button 
                type="button"
                onClick={handlePrint}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-black shadow-xl shadow-emerald-200 flex items-center transition-all duration-300 active:scale-95"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Save as PDF
              </button>
            )}
            <button 
              type="button"
              onClick={handleLogout}
              className="p-2.5 bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-all"
              title="Logout"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full pt-8 px-4 pb-24">
        {view === 'edit' ? (
          <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
        ) : (
          <div className="print-wrap bg-slate-300 p-8 sm:p-12 rounded-[2rem] overflow-x-auto print:bg-white print:p-0 flex justify-center shadow-inner">
             <div className="scale-75 origin-top sm:scale-100 transition-transform duration-500">
                <InvoicePreview data={invoiceData} />
             </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 text-center text-xs text-slate-500 font-bold no-print z-50">
        &copy; 2025 Pawar Civil Engineering GST Solutions • Professional Contractor Invoicing
      </footer>
    </div>
  );
};

export default App;
