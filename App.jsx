import React, { useState, useEffect } from 'react';

const App = () => {
  const [selectedIncome, setSelectedIncome] = useState('');
  const [selectedExpense, setSelectedExpense] = useState('');
  const [selectedCreditCard, setSelectedCreditCard] = useState('');
  const [selectedShopee, setSelectedShopee] = useState('');
  const [incomeAmount, setIncomeAmount] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [creditCardAmount, setCreditCardAmount] = useState('');
  const [shopeeAmount, setShopeeAmount] = useState('');
  const [otherExpenseAmount, setOtherExpenseAmount] = useState('');
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [currentMonth, setCurrentMonth] = useState(new Date().toLocaleString('th-TH', { month: 'long' }));
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear() + 543);

  const incomeCategories = [
    { name: 'เงินเดือน', color: 'bg-blue-500' },
    { name: 'รายรับอื่นๆ', color: 'bg-green-500' }
  ];

  const expenseCategories = [
    { name: 'จ่ายค่าน้ำ', color: 'bg-cyan-500' },
    { name: 'ค่าไฟ', color: 'bg-yellow-500' },
    { name: 'ค่าบัตรเครดิต', color: 'bg-purple-500' },
    { name: 'Shopee', color: 'bg-orange-500' },
    { name: 'จ่ายค่าเรียนหลาน', color: 'bg-indigo-500' },
    { name: 'จ่ายให้แม่', color: 'bg-pink-500' }
  ];

  const creditCards = [
    { name: 'ธนาคารกรุงเทพฯ', color: 'bg-blue-600' },
    { name: 'กสิกร Visa Shopee', color: 'bg-green-500' },
    { name: 'กสิกร Visa Platium', color: 'bg-green-600' },
    { name: 'กสิกร Mastercard', color: 'bg-green-700' },
    { name: 'กรุงไทย', color: 'bg-blue-400' },
    { name: 'Fistchoice Card', color: 'bg-yellow-500' },
    { name: 'CentralCard', color: 'bg-yellow-600' }
  ];

  const shopeeOptions = [
    { name: 'sPayLater Utx9919', color: 'bg-orange-500' },
    { name: 'EssyCash Utx9919', color: 'bg-orange-600' },
    { name: 'sPayLater Note3216', color: 'bg-orange-400' },
    { name: 'EasyCash Note32016', color: 'bg-orange-700' },
    { name: 'Shopee LimitLater Note', color: 'bg-orange-800' },
    { name: 'Lazada Laz7557', color: 'bg-red-500' },
    { name: 'Line BK', color: 'bg-green-500' }
  ];

  // Calculate totals whenever any amount changes
  useEffect(() => {
    let incomeTotal = 0;
    let expenseTotal = 0;
    
    if (incomeAmount && selectedIncome) incomeTotal += parseFloat(incomeAmount) || 0;
    if (expenseAmount && selectedExpense && selectedExpense !== 'ค่าบัตรเครดิต' && selectedExpense !== 'Shopee') expenseTotal += parseFloat(expenseAmount) || 0;
    if (creditCardAmount && selectedCreditCard) expenseTotal += parseFloat(creditCardAmount) || 0;
    if (shopeeAmount && selectedShopee) expenseTotal += parseFloat(shopeeAmount) || 0;
    if (otherExpenseAmount && (selectedExpense === 'จ่ายค่าเรียนหลาน' || selectedExpense === 'จ่ายให้แม่')) expenseTotal += parseFloat(otherExpenseAmount) || 0;
    
    setTotalIncome(incomeTotal);
    setTotalExpense(expenseTotal);
  }, [incomeAmount, expenseAmount, creditCardAmount, shopeeAmount, otherExpenseAmount, selectedIncome, selectedExpense, selectedCreditCard, selectedShopee]);

  // Handle income selection - automatically focus on amount field
  const handleIncomeSelect = (incomeName) => {
    setSelectedIncome(incomeName);
    setIncomeAmount('');
    setTimeout(() => {
      const input = document.getElementById('income-amount');
      if (input) input.focus();
    }, 100);
  };

  // Handle expense selection - automatically focus on amount field when applicable
  const handleExpenseSelect = (expenseName) => {
    setSelectedExpense(expenseName);
    
    // For simple expenses, focus on the amount field immediately
    if (expenseName !== 'ค่าบัตรเครดิต' && expenseName !== 'Shopee') {
      setExpenseAmount('');
      setTimeout(() => {
        const input = document.getElementById('expense-amount');
        if (input) input.focus();
      }, 100);
    } else if (expenseName === 'จ่ายค่าเรียนหลาน' || expenseName === 'จ่ายให้แม่') {
      setOtherExpenseAmount('');
      setTimeout(() => {
        const input = document.getElementById('other-expense-amount');
        if (input) input.focus();
      }, 100);
    }
  };

  // Handle credit card selection - automatically focus on amount field
  const handleCreditCardSelect = (cardName) => {
    setSelectedCreditCard(cardName);
    setCreditCardAmount('');
    setTimeout(() => {
      const input = document.getElementById('credit-card-amount');
      if (input) input.focus();
    }, 100);
  };

  // Handle Shopee selection - automatically focus on amount field
  const handleShopeeSelect = (shopeeName) => {
    setSelectedShopee(shopeeName);
    setShopeeAmount('');
    setTimeout(() => {
      const input = document.getElementById('shopee-amount');
      if (input) input.focus();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-32">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 shadow-lg">
        <h1 className="text-2xl font-bold text-center">การเงินส่วนบุคคล</h1>
        <h2 className="text-xl text-center mt-2">รายรับ-รายจ่าย</h2>
        <div className="text-center mt-2 text-lg">
          ประจำเดือน {currentMonth} , ปี {currentYear}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Income Section */}
        <div className="bg-gray-800 rounded-lg p-4 shadow-md">
          <h3 className="text-xl font-semibold mb-4">เมนูรายรับ</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {incomeCategories.map((item, index) => (
              <button
                key={index}
                onClick={() => handleIncomeSelect(item.name)}
                className={`p-3 rounded-lg font-medium transition-all ${
                  selectedIncome === item.name ? 'ring-2 ring-white' : ''
                } ${item.color} text-white`}
              >
                {item.name}
              </button>
            ))}
          </div>
          {selectedIncome && (
            <div className="mt-4">
              <label className="block mb-2 text-sm font-medium">จำนวนเงิน (บาท)</label>
              <input
                id="income-amount"
                type="number"
                placeholder="กรอกจำนวนเงิน"
                value={incomeAmount}
                onChange={(e) => setIncomeAmount(e.target.value)}
                className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
                step="0.01"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* Expense Section */}
        <div className="bg-gray-800 rounded-lg p-4 shadow-md">
          <h3 className="text-xl font-semibold mb-4">เมนูรายจ่าย</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {expenseCategories.map((item, index) => (
              <button
                key={index}
                onClick={() => handleExpenseSelect(item.name)}
                className={`p-3 rounded-lg font-medium transition-all ${
                  selectedExpense === item.name ? 'ring-2 ring-white' : ''
                } ${item.color} text-white`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Credit Card Submenu */}
          {selectedExpense === 'ค่าบัตรเครดิต' && (
            <div className="mt-4">
              <h4 className="text-lg font-medium mb-3">เลือกบัตรเครดิต</h4>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {creditCards.map((card, index) => (
                  <button
                    key={index}
                    onClick={() => handleCreditCardSelect(card.name)}
                    className={`p-3 rounded-lg font-medium transition-all ${
                      selectedCreditCard === card.name ? 'ring-2 ring-white' : ''
                    } ${card.color} text-white`}
                  >
                    {card.name}
                  </button>
                ))}
              </div>
              {selectedCreditCard && (
                <div className="mt-4">
                  <label className="block mb-2 text-sm font-medium">จำนวนเงิน (บาท)</label>
                  <input
                    id="credit-card-amount"
                    type="number"
                    placeholder="กรอกจำนวนเงิน"
                    value={creditCardAmount}
                    onChange={(e) => setCreditCardAmount(e.target.value)}
                    className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="0.01"
                    autoFocus
                  />
                </div>
              )}
            </div>
          )}

          {/* Shopee Submenu */}
          {selectedExpense === 'Shopee' && (
            <div className="mt-4">
              <h4 className="text-lg font-medium mb-3">เลือกบริการ Shopee</h4>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {shopeeOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleShopeeSelect(option.name)}
                    className={`p-3 rounded-lg font-medium transition-all ${
                      selectedShopee === option.name ? 'ring-2 ring-white' : ''
                    } ${option.color} text-white`}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
              {selectedShopee && (
                <div className="mt-4">
                  <label className="block mb-2 text-sm font-medium">จำนวนเงิน (บาท)</label>
                  <input
                    id="shopee-amount"
                    type="number"
                    placeholder="กรอกจำนวนเงิน"
                    value={shopeeAmount}
                    onChange={(e) => setShopeeAmount(e.target.value)}
                    className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="0.01"
                    autoFocus
                  />
                </div>
              )}
            </div>
          )}

          {/* Other Expenses */}
          {(selectedExpense === 'จ่ายค่าเรียนหลาน' || selectedExpense === 'จ่ายให้แม่') && (
            <div className="mt-4">
              <label className="block mb-2 text-sm font-medium">จำนวนเงิน (บาท)</label>
              <input
                id="other-expense-amount"
                type="number"
                placeholder="กรอกจำนวนเงิน"
                value={otherExpenseAmount}
                onChange={(e) => setOtherExpenseAmount(e.target.value)}
                className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
                step="0.01"
                autoFocus
              />
            </div>
          )}

          {/* Simple Expenses */}
          {selectedExpense && selectedExpense !== 'ค่าบัตรเครดิต' && selectedExpense !== 'Shopee' && 
           selectedExpense !== 'จ่ายค่าเรียนหลาน' && selectedExpense !== 'จ่ายให้แม่' && (
            <div className="mt-4">
              <label className="block mb-2 text-sm font-medium">จำนวนเงิน (บาท)</label>
              <input
                id="expense-amount"
                type="number"
                placeholder="กรอกจำนวนเงิน"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                className="w-full p-3 bg-gray-700 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
                step="0.01"
                autoFocus
              />
            </div>
          )}
        </div>
      </div>

      {/* Summary Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-4">
        <div className="flex justify-between items-center mb-2">
          <div className="text-green-400 font-semibold">
            สรุปรายรับ: {totalIncome.toLocaleString()} บาท
          </div>
          <div className="text-red-400 font-semibold">
            สรุปรายจ่าย: {totalExpense.toLocaleString()} บาท
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4 text-center">
          <div className="text-white text-sm">ยอดเงินคงเหลือ</div>
          <div className="text-white text-3xl font-bold">
            {(totalIncome - totalExpense).toLocaleString()} บาท
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
