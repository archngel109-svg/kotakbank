import React, { useState } from 'react';

const BankStatement = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showBalance, setShowBalance] = useState(true);

  const users = [
    {
      id: 1,
      email: 'prayag@example.com',
      password: 'password123',
      name: 'Prayag Saxena',
      crn: 'xxxxxx355',
      accountNumber: '4447671809',
      accountType: 'Savings',
      branch: 'Noida Sector 51',
      branchPhone: '8377008064',
      micr: '110485056',
      ifsc: 'KKBK0000154',
      address:
        'Amarpali Sapphire K-1504, Noida Sec-45, Gautam Budh Nagar - 201303, Uttar Pradesh - India',
      balance: 2000,
    },
  ];

  const transactions = [
    {
      id: 1,
      date: '01 Jun 2025',
      desc: 'Opening Balance',
      debit: null,
      credit: null,
      bal: 0,
      refNo: '-',
    },
    {
      id: 2,
      date: '28 Jun 2025',
      desc: 'NEFT/TRANSFER FROM HDFC BANK ACCOUNT 7662/SALARY TRANSFER',
      debit: null,
      credit: 1222000,
      bal: 1222000,
      refNo: 'NEFT-HDFC0007662-20250628-115230',
    },
    {
      id: 3,
      date: '02 Jul 2025',
      desc: 'Flipkart Online Purchase/Electronics & Mobile/Debit',
      debit: 45000,
      credit: null,
      bal: 1177000,
      refNo: 'MPOS-FLIPKART-45000-20250702-093456',
    },
    {
      id: 4,
      date: '05 Jul 2025',
      desc: 'UPI/GOOGLE PAY/TRANSFER TO FRIEND/UPI TRANSFER',
      debit: 25000,
      credit: null,
      bal: 1152000,
      refNo: 'UPI-GOOGLEPAY-25000-20250705-142345',
    },
    {
      id: 5,
      date: '08 Jul 2025',
      desc: 'Netflix Monthly Subscription/Streaming Service/Debit',
      debit: 199,
      credit: null,
      bal: 1151801,
      refNo: 'MPOS-NETFLIX-199-20250708-033012',
    },
    {
      id: 6,
      date: '12 Jul 2025',
      desc: 'Mobile Recharge/Jio Prepaid/Online Recharge',
      debit: 449,
      credit: null,
      bal: 1151352,
      refNo: 'BILLPAY-JIO-449-20250712-185643',
    },
    {
      id: 7,
      date: '18 Jul 2025',
      desc: 'Electricity Bill Payment/Online Bill Debit',
      debit: 2500,
      credit: null,
      bal: 1148852,
      refNo: 'BILLPAY-ELEC-2500-20250718-154321',
    },
    {
      id: 8,
      date: '25 Jul 2025',
      desc: 'Spotify Premium Subscription/Music Service/Debit',
      debit: 119,
      credit: null,
      bal: 1148733,
      refNo: 'MPOS-SPOTIFY-119-20250725-091247',
    },
    {
      id: 9,
      date: '02 Aug 2025',
      desc: 'BigBasket Grocery Shopping/Vegetables & Provisions/Online',
      debit: 6500,
      credit: null,
      bal: 1142233,
      refNo: 'MPOS-BIGBASKET-6500-20250802-165834',
    },
    {
      id: 10,
      date: '15 Aug 2025',
      desc: 'UPI/PHONEPE/TRANSFER TO COUSIN/UPI TRANSFER',
      debit: 50000,
      credit: null,
      bal: 1092233,
      refNo: 'UPI-PHONEPE-50000-20250815-120156',
    },
    {
      id: 11,
      date: '18 Aug 2025',
      desc: 'Water Bill Payment/Online Debit',
      debit: 850,
      credit: null,
      bal: 1091383,
      refNo: 'BILLPAY-WATER-850-20250818-073421',
    },
    {
      id: 12,
      date: '25 Aug 2025',
      desc: 'Airtel Mobile Bill/Postpaid Monthly Payment',
      debit: 1299,
      credit: null,
      bal: 1090084,
      refNo: 'BILLPAY-AIRTEL-1299-20250825-085634',
    },
    {
      id: 13,
      date: '02 Sep 2025',
      desc: 'Petrol Pump/Fuel Purchase/NOZZLE DEBIT',
      debit: 2800,
      credit: null,
      bal: 1087284,
      refNo: 'POS-FUEL-2800-20250902-162847',
    },
    {
      id: 14,
      date: '10 Sep 2025',
      desc: 'Myntra Online Shopping/Clothing Purchase/Debit',
      debit: 8900,
      credit: null,
      bal: 1078384,
      refNo: 'MPOS-MYNTRA-8900-20250910-194621',
    },
    {
      id: 15,
      date: '18 Sep 2025',
      desc: 'YouTube Premium Subscription/Entertainment/Debit',
      debit: 99,
      credit: null,
      bal: 1078285,
      refNo: 'MPOS-YOUTUBE-99-20250918-041523',
    },
    {
      id: 16,
      date: '02 Oct 2025',
      desc: 'Adobe Creative Cloud Subscription/Software/Monthly Debit',
      debit: 599,
      credit: null,
      bal: 1077686,
      refNo: 'MPOS-ADOBE-599-20251002-112345',
    },
    {
      id: 17,
      date: '12 Oct 2025',
      desc: 'UPI/PAYTM/TRANSFER TO SISTER/UPI TRANSFER',
      debit: 30000,
      credit: null,
      bal: 1047686,
      refNo: 'UPI-PAYTM-30000-20251012-135247',
    },
    {
      id: 18,
      date: '18 Oct 2025',
      desc: 'Insurance Premium/Health Insurance/Debit',
      debit: 8500,
      credit: null,
      bal: 1039186,
      refNo: 'BILLPAY-INS-8500-20251018-152634',
    },
    {
      id: 19,
      date: '25 Oct 2025',
      desc: 'Laptop Charger Purchase/Electronics/Online Debit',
      debit: 4200,
      credit: null,
      bal: 1034986,
      refNo: 'MPOS-ELECTRONICS-4200-20251025-181922',
    },
    {
      id: 20,
      date: '03 Nov 2025',
      desc: 'Cafe Coffee Day/Beverages Order/UPI Payment',
      debit: 320,
      credit: null,
      bal: 1034666,
      refNo: 'UPI-CCD-320-20251103-143015',
    },
    {
      id: 21,
      date: '08 Nov 2025',
      desc: 'Nykaa Beauty Online/Cosmetics & Skincare/Purchase',
      debit: 3200,
      credit: null,
      bal: 1031466,
      refNo: 'MPOS-NYKAA-3200-20251108-095642',
    },
    {
      id: 22,
      date: '15 Nov 2025',
      desc: 'UPI/GOOGLE PAY/MOVIE TICKET PAYMENT/UPI',
      debit: 700,
      credit: null,
      bal: 1030766,
      refNo: 'MPOS-INOX-700-20251115-201847',
    },
    {
      id: 23,
      date: '22 Nov 2025',
      desc: 'Apparel Shopping/T-shirts & Accessories/Online',
      debit: 2800,
      credit: null,
      bal: 1027966,
      refNo: 'MPOS-APPAREL-2800-20251122-173525',
    },
    {
      id: 24,
      date: '25 Nov 2025',
      desc: 'Ajio Fashion/Casual Wear Purchase/Online Debit',
      debit: 5200,
      credit: null,
      bal: 1022766,
      refNo: 'MPOS-AJIO-5200-20251125-160834',
    },
    {
      id: 25,
      date: '28 Nov 2025',
      desc: 'NEFT/OSAKA INSTITUTE OF TECHNOLOGY/INTERNATIONAL WIRE TRANSFER TO JAPAN/TUITION FEES REMITTED TO JAPAN',
      debit: 900000,
      credit: null,
      bal: 122766,
      refNo: 'NEFT-OSAKA-900000-20251128-084521',
    },
    {
      id: 26,
      date: '01 Dec 2025',
      desc: 'Netflix/December Subscription Renewal/Entertainment',
      debit: 199,
      credit: null,
      bal: 122567,
      refNo: 'MPOS-NETFLIX-199-20251201-051234',
    },
    {
      id: 27,
      date: '05 Dec 2025',
      desc: 'BookStudio Online/Books Purchase/Debit',
      debit: 1800,
      credit: null,
      bal: 120767,
      refNo: 'MPOS-BOOKSTUDIO-1800-20251205-142856',
    },
    {
      id: 28,
      date: '10 Dec 2025',
      desc: 'Spotify December Subscription/Music Streaming/Debit',
      debit: 119,
      credit: null,
      bal: 120648,
      refNo: 'MPOS-SPOTIFY-119-20251210-033847',
    },
    {
      id: 29,
      date: '15 Dec 2025',
      desc: 'Gym Membership/Annual Renewal/Online Payment',
      debit: 15000,
      credit: null,
      bal: 105648,
      refNo: 'BILLPAY-GYM-15000-20251215-094125',
    },
    {
      id: 30,
      date: '20 Dec 2025',
      desc: 'Amazon Purchase/Gifts & Books/Holiday Season',
      debit: 103648,
      credit: null,
      bal: 2000,
      refNo: 'MPOS-AMAZON-103648-20251220-175342',
    },
  ];

  const handleLogin = () => {
    setLoginError('');
    const user = users.find(
      (u) => u.email === loginEmail && u.password === loginPassword
    );
    if (!user) {
      setLoginError('Invalid email or password');
      return;
    }
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginEmail('');
    setLoginPassword('');
  };

  const formatCurrency = (amount) => {
    if (amount === null) return '-';
    return '₹' + amount.toLocaleString('en-IN');
  };

  if (!isLoggedIn) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '420px',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
              padding: '40px 24px',
              textAlign: 'center',
            }}
          >
            <img
              src="/kotak-logo.jpg"
              alt="Kotak"
              style={{
                height: '90px',
                width: 'auto',
                marginBottom: '20px',
                objectFit: 'contain',
              }}
            />
            <h1
              style={{
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold',
                margin: '0',
              }}
            >
              Kotak Mahindra Bank
            </h1>
            <p
              style={{
                color: '#fecaca',
                fontSize: '13px',
                margin: '8px 0 0 0',
              }}
            >
              Digital Banking
            </p>
          </div>

          <div style={{ padding: '32px 24px' }}>
            <h2
              style={{
                fontSize: '22px',
                fontWeight: 'bold',
                color: '#1f2937',
                margin: '0 0 24px 0',
              }}
            >
              Login
            </h2>

            {loginError && (
              <div
                style={{
                  background: '#fee2e2',
                  border: '1px solid #fca5a5',
                  color: '#dc2626',
                  padding: '12px',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  fontSize: '13px',
                }}
              >
                ⚠️ {loginError}
              </div>
            )}

            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Email"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '8px',
                marginBottom: '12px',
                fontSize: '15px',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
              }}
            />

            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Password"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '15px',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
              }}
            />

            <button
              onClick={handleLogin}
              style={{
                width: '100%',
                padding: '14px',
                background: '#dc2626',
                color: 'white',
                fontSize: '16px',
                fontWeight: 'bold',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              LOGIN
            </button>

            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                padding: '16px',
                marginTop: '24px',
              }}
            >
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: 'bold',
                  color: '#dc2626',
                  margin: '0 0 8px 0',
                }}
              >
                📌 Test Credentials:
              </p>
              <p
                style={{ fontSize: '12px', color: '#4b5563', margin: '4px 0' }}
              >
                <strong>Email:</strong> prayag@example.com
              </p>
              <p style={{ fontSize: '12px', color: '#4b5563', margin: '0' }}>
                <strong>Password:</strong> password123
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'white',
        padding: '32px 16px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '32px',
            gap: '24px',
          }}
        >
          <div>
            <img
              src="/kotak-logo.jpg"
              alt="Logo"
              style={{
                height: '80px',
                width: 'auto',
                marginBottom: '16px',
                objectFit: 'contain',
              }}
            />
            <h2
              style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#111827',
                margin: '0 0 8px 0',
              }}
            >
              Account Statement
            </h2>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: '0' }}>
              01 Jun 2025 - 31 Dec 2025
            </p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '10px 16px',
              fontSize: '14px',
              color: '#dc2626',
              background: '#fee2e2',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            Logout
          </button>
        </div>

        <div
          style={{
            background: '#f3f4f6',
            padding: '24px',
            borderRadius: '10px',
            marginBottom: '24px',
          }}
        >
          <h3
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#111827',
              margin: '0 0 8px 0',
            }}
          >
            {users[0].name}
          </h3>
          <p
            style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 16px 0' }}
          >
            CRN: {users[0].crn}
          </p>
          <p
            style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 16px 0' }}
          >
            {users[0].address}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
            }}
          >
            <div>
              <p
                style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  margin: '0 0 4px 0',
                }}
              >
                Account Number
              </p>
              <p
                style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#111827',
                  margin: '0',
                }}
              >
                {users[0].accountNumber}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  margin: '0 0 4px 0',
                }}
              >
                Branch
              </p>
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#111827',
                  margin: '0',
                }}
              >
                {users[0].branch}
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
            color: 'white',
            padding: '32px 24px',
            borderRadius: '10px',
            marginBottom: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '13px',
                color: '#fecaca',
                margin: '0 0 12px 0',
              }}
            >
              Current Balance
            </p>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', margin: '0' }}>
              {showBalance ? '₹2,000' : '••••••••'}
            </h2>
          </div>
          <button
            onClick={() => setShowBalance(!showBalance)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fecaca',
              cursor: 'pointer',
              fontSize: '28px',
              padding: '0',
            }}
          >
            {showBalance ? '👁️' : '🙈'}
          </button>
        </div>

        <div
          style={{
            borderRadius: '10px',
            border: '2px solid #dc2626',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: '#dc2626',
              color: 'white',
              padding: '16px',
              fontWeight: 'bold',
              fontSize: '14px',
            }}
          >
            Savings Account Transactions
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr
                  style={{
                    background: '#f3f4f6',
                    borderBottom: '2px solid #e5e7eb',
                  }}
                >
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    #
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    Date
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    Description
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    Chq/Ref. No.
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'right',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    Withdrawal
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'right',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    Deposit
                  </th>
                  <th
                    style={{
                      padding: '12px',
                      textAlign: 'right',
                      fontWeight: 'bold',
                      fontSize: '12px',
                    }}
                  >
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn, idx) => (
                  <tr
                    key={txn.id}
                    style={{
                      borderBottom: '1px solid #e5e7eb',
                      background: idx % 2 === 0 ? 'white' : '#fafafa',
                    }}
                  >
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                      }}
                    >
                      {txn.id}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {txn.date}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: '11px',
                        maxWidth: '300px',
                      }}
                    >
                      {txn.desc}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        fontWeight: 'bold',
                        color: '#dc2626',
                      }}
                    >
                      {txn.refNo}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        textAlign: 'right',
                        fontSize: '12px',
                        color: '#dc2626',
                        fontWeight: '500',
                      }}
                    >
                      {txn.debit ? formatCurrency(txn.debit) : '-'}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        textAlign: 'right',
                        fontSize: '12px',
                        color: '#16a34a',
                        fontWeight: '500',
                      }}
                    >
                      {txn.credit ? formatCurrency(txn.credit) : '-'}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        textAlign: 'right',
                        fontSize: '12px',
                        fontWeight: 'bold',
                      }}
                    >
                      {formatCurrency(txn.bal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          style={{
            marginTop: '24px',
            padding: '16px',
            background: '#f3f4f6',
            borderRadius: '8px',
            fontSize: '12px',
            color: '#6b7280',
          }}
        >
          <p style={{ margin: '0 0 8px 0' }}>Opening Balance: ₹0.00</p>
          <p style={{ margin: '0' }}>Closing Balance: ₹2,000</p>
        </div>

        <div
          style={{
            textAlign: 'center',
            color: '#6b7280',
            fontSize: '11px',
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid #e5e7eb',
          }}
        >
          <p style={{ margin: '0 0 8px 0' }}>
            Branch Address: {users[0].branch}, Phone: {users[0].branchPhone}
          </p>
          <p style={{ margin: '0 0 8px 0' }}>
            MICR: {users[0].micr} | IFSC: {users[0].ifsc}
          </p>
          <p style={{ margin: '0 0 12px 0' }}>
            © 2024 Kotak Mahindra Bank Limited. CIN: L65110MH1985PLC038137
          </p>
          <p style={{ margin: '0', fontStyle: 'italic', color: '#9ca3af' }}>
            This is a system generated report and does not require signature and
            stamp.
          </p>
          <p
            style={{
              margin: '8px 0 0 0',
              fontWeight: 'bold',
              color: '#dc2626',
            }}
          >
            End of Statement
          </p>
        </div>
      </div>
    </div>
  );
};

export default BankStatement;
