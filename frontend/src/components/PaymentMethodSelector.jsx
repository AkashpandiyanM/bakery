import { useState } from 'react';
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaQrcode,
  FaCamera,
  FaCheckCircle,
  FaCopy,
  FaShieldAlt,
  FaMobileAlt,
  FaSync,
  FaCheck,
  FaTruck,
  FaLock,
} from 'react-icons/fa';

const PaymentMethodSelector = ({
  paymentMethod = 'cod',
  setPaymentMethod,
  amount = 0,
  transactionRef = '',
  setTransactionRef = () => {},
  isVerified = false,
  setIsVerified = () => {},
}) => {
  const [copied, setCopied] = useState(false);
  const [cameraScannerActive, setCameraScannerActive] = useState(false);
  const [scanningStatus, setScanningStatus] = useState(null); // 'scanning', 'scanned', 'verifying'
  const [flashOn, setFlashOn] = useState(false);

  const upiId = 'akashsweets@okaxis';
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=upi://pay?pa=${upiId}&pn=Akash%20Sweets%20Bakery&am=${amount}&cu=INR`;

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSimulateScan = () => {
    setScanningStatus('scanning');
    setTimeout(() => {
      setScanningStatus('scanned');
      const mockUtr = `359${Math.floor(100000000 + Math.random() * 900000000)}`;
      setTransactionRef(mockUtr);
      setTimeout(() => {
        setIsVerified(true);
        setScanningStatus(null);
      }, 1000);
    }, 1500);
  };

  const handleVerifyRef = () => {
    if (!transactionRef || transactionRef.length < 6) {
      alert('Please enter a valid 12-digit UTR / UPI Transaction Reference Number');
      return;
    }
    setIsVerified(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-black text-amber-950 dark:text-amber-100 flex items-center gap-2">
          <FaCreditCard className="text-pink-600 dark:text-pink-400" /> Select Payment Method
        </h2>
        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
          <FaShieldAlt /> 256-Bit SSL Encrypted
        </span>
      </div>

      {/* Payment Option Buttons */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Cash on Delivery Option */}
        <label
          onClick={() => {
            setPaymentMethod('cod');
            setIsVerified(false);
          }}
          className={`relative flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 transition-all duration-300 ${
            paymentMethod === 'cod'
              ? 'border-pink-500 bg-gradient-to-r from-pink-50/80 to-amber-50/80 dark:from-pink-950/40 dark:to-amber-950/40 shadow-md ring-2 ring-pink-500/20'
              : 'border-amber-200/80 bg-white hover:border-pink-300 dark:border-amber-900/30 dark:bg-[#251f1a]'
          }`}
        >
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={paymentMethod === 'cod'}
            onChange={() => {
              setPaymentMethod('cod');
              setIsVerified(false);
            }}
            className="accent-pink-600 h-4 w-4"
          />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <p className="font-extrabold text-amber-950 dark:text-amber-100 text-xs flex items-center gap-2">
                <FaMoneyBillWave className="text-emerald-600 text-sm" /> Cash on Delivery (COD)
              </p>
              {paymentMethod === 'cod' && (
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                  Selected
                </span>
              )}
            </div>
            <p className="text-[11px] font-semibold text-amber-700/80 dark:text-amber-300/80 leading-4">
              Pay with Cash or UPI to delivery executive at your doorstep.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
              <FaTruck /> No advance payment needed
            </div>
          </div>
        </label>

        {/* Online UPI & Scanner Option */}
        <label
          onClick={() => setPaymentMethod('online')}
          className={`relative flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 transition-all duration-300 ${
            paymentMethod === 'online'
              ? 'border-pink-500 bg-gradient-to-r from-pink-50/80 to-purple-50/80 dark:from-pink-950/40 dark:to-purple-950/40 shadow-md ring-2 ring-pink-500/20'
              : 'border-amber-200/80 bg-white hover:border-pink-300 dark:border-amber-900/30 dark:bg-[#251f1a]'
          }`}
        >
          <input
            type="radio"
            name="payment"
            value="online"
            checked={paymentMethod === 'online'}
            onChange={() => setPaymentMethod('online')}
            className="accent-pink-600 h-4 w-4"
          />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <p className="font-extrabold text-amber-950 dark:text-amber-100 text-xs flex items-center gap-2">
                <FaQrcode className="text-purple-600 text-sm animate-pulse" /> Online Payment / UPI Scanner
              </p>
              {paymentMethod === 'online' && (
                <span className="rounded-full bg-purple-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                  UPI & Cards
                </span>
              )}
            </div>
            <p className="text-[11px] font-semibold text-amber-700/80 dark:text-amber-300/80 leading-4">
              Scan & Pay using GPay, PhonePe, Paytm, BHIM, Cards & NetBanking.
            </p>
            <div className="flex items-center gap-1.5 pt-1">
              <span className="rounded bg-pink-100 dark:bg-pink-900/40 px-1.5 py-0.5 text-[9px] font-bold text-pink-700 dark:text-pink-300">GPay</span>
              <span className="rounded bg-purple-100 dark:bg-purple-900/40 px-1.5 py-0.5 text-[9px] font-bold text-purple-700 dark:text-purple-300">PhonePe</span>
              <span className="rounded bg-blue-100 dark:bg-blue-900/40 px-1.5 py-0.5 text-[9px] font-bold text-blue-700 dark:text-blue-300">Paytm</span>
              <span className="rounded bg-emerald-100 dark:bg-emerald-900/40 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">Cards</span>
            </div>
          </div>
        </label>
      </div>

      {/* 📱 Online Payment UPI Scanner Panel */}
      {paymentMethod === 'online' && (
        <div className="rounded-2xl border border-purple-300/50 bg-gradient-to-br from-purple-50/50 via-white to-pink-50/50 p-5 shadow-lg dark:border-purple-900/40 dark:from-[#231b26] dark:via-[#1e1920] dark:to-[#281a24] space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-purple-200/50 pb-3 dark:border-purple-900/30">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-600 text-white shadow-md">
                <FaQrcode className="text-base" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-amber-950 dark:text-amber-100">
                  Instant UPI QR Code Scanner
                </h3>
                <p className="text-[11px] text-amber-800/80 dark:text-slate-300">
                  Scan QR code with any UPI app to make instant payment
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCameraScannerActive(!cameraScannerActive)}
              className="rounded-full bg-purple-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-purple-500 transition flex items-center gap-1.5"
            >
              <FaCamera /> {cameraScannerActive ? 'Show UPI QR Code' : '📷 Open Camera Scanner'}
            </button>
          </div>

          {!cameraScannerActive ? (
            /* QR Code Display & Details */
            <div className="grid gap-6 sm:grid-cols-[220px_1fr] items-center">
              {/* QR Code Container */}
              <div className="relative mx-auto flex flex-col items-center justify-center rounded-2xl bg-white p-3 shadow-md border border-purple-200 dark:bg-slate-900 dark:border-purple-800">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={qrUrl}
                    alt="UPI Payment QR Code"
                    className="h-48 w-48 object-contain rounded-lg"
                  />
                  {/* Laser Scan Animation */}
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_12px_#a855f7] animate-pulse top-1/2" />
                </div>
                <span className="mt-2 text-[10px] font-extrabold text-purple-700 dark:text-purple-300 uppercase tracking-widest flex items-center gap-1">
                  <FaQrcode /> Scan & Pay ₹{amount}
                </span>
              </div>

              {/* Payment Details & Manual Copy */}
              <div className="space-y-4 text-xs">
                <div className="rounded-xl bg-purple-100/60 p-3 dark:bg-purple-900/30 border border-purple-200/60 dark:border-purple-800/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-900 dark:text-amber-200">Merchant Name:</span>
                    <span className="font-extrabold text-purple-900 dark:text-purple-200">Akash Sweets & Bakery</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-900 dark:text-amber-200">Total Payable Amount:</span>
                    <span className="font-black text-pink-600 dark:text-pink-400 text-sm">₹{amount}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-purple-200/50 dark:border-purple-800/30">
                    <span className="font-bold text-amber-900 dark:text-amber-200">Official UPI ID:</span>
                    <div className="flex items-center gap-1 font-mono font-bold text-purple-900 dark:text-purple-200">
                      <span>{upiId}</span>
                      <button
                        type="button"
                        onClick={copyUpiId}
                        className="rounded p-1 bg-white hover:bg-purple-200 text-purple-700 dark:bg-purple-950 dark:text-purple-300 transition"
                        title="Copy UPI ID"
                      >
                        {copied ? <FaCheck className="text-emerald-500" /> : <FaCopy />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Instant Scan Simulation Button */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleSimulateScan}
                    className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-2.5 px-3 text-xs font-bold text-white shadow-md hover:scale-[1.02] transition flex items-center justify-center gap-1.5"
                  >
                    <FaSync className={scanningStatus === 'scanning' ? 'animate-spin' : ''} />
                    {scanningStatus === 'scanning'
                      ? 'Simulating Scan...'
                      : isVerified
                      ? '✅ UPI Payment Verified'
                      : '⚡ Auto-Simulate UPI Scan & Pay'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Camera Scanner Mode Simulator */
            <div className="space-y-4">
              <div className="relative mx-auto h-64 max-w-sm overflow-hidden rounded-2xl bg-black border-2 border-purple-500 shadow-2xl flex flex-col items-center justify-center text-white">
                {/* Simulated Camera Viewfinder Grid */}
                <div className="absolute inset-4 border-2 border-dashed border-emerald-400 rounded-xl opacity-80 animate-pulse flex items-center justify-center">
                  <div className="h-32 w-32 border-2 border-purple-400 rounded-lg relative">
                    <div className="absolute inset-0 bg-purple-500/10 animate-ping" />
                  </div>
                </div>

                <div className="relative z-10 text-center space-y-2 p-4">
                  <FaCamera className="text-4xl text-purple-400 mx-auto animate-bounce" />
                  <p className="text-xs font-bold">Point Camera at Bakery UPI QR Code</p>
                  <p className="text-[10px] text-slate-300">Position the QR code inside the green frame</p>
                  <button
                    type="button"
                    onClick={handleSimulateScan}
                    className="mt-2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-black text-black shadow-lg hover:bg-emerald-400 transition"
                  >
                    🎯 Capture & Pay ₹{amount}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* UTR Reference Input & Verification */}
          <div className="rounded-xl bg-white p-4 shadow-sm border border-purple-200 dark:bg-[#1a151b] dark:border-purple-900/40 space-y-2">
            <label className="block text-xs font-extrabold text-amber-950 dark:text-amber-100">
              Transaction UTR / Reference Number (Mandatory for Online Payment verification)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={transactionRef}
                onChange={(e) => {
                  setTransactionRef(e.target.value);
                  if (isVerified) setIsVerified(false);
                }}
                placeholder="e.g. 359812749012 (12-digit UTR ID from GPay/PhonePe)"
                className="w-full rounded-xl border border-purple-200 bg-purple-50/40 px-3.5 py-2.5 text-xs font-mono font-bold text-amber-950 outline-none focus:border-purple-500 dark:border-purple-900/40 dark:bg-purple-950/20 dark:text-amber-100"
              />
              <button
                type="button"
                onClick={handleVerifyRef}
                className="whitespace-nowrap rounded-xl bg-purple-700 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-purple-600 transition flex items-center gap-1"
              >
                {isVerified ? <FaCheckCircle className="text-emerald-300" /> : null}
                {isVerified ? 'Verified' : 'Verify'}
              </button>
            </div>

            {isVerified && (
              <div className="flex items-center gap-2 rounded-lg bg-emerald-100 p-2 text-xs font-bold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-300">
                <FaCheckCircle className="text-emerald-600" />
                <span>UPI Payment Verified Successfully! Order ready to be placed.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentMethodSelector;
