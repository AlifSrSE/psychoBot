import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Calculator, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

interface ApplicationData {
  // Personal Information
  borrowerId: string;
  applicationId: string;

  // Data Points
  fiNature: 'suppliers' | 'mfi' | 'nbfi' | 'bank' | 'drutoloan';
  repaymentAmount: number;
  defaultTime: 'default' | 'overdue_7' | 'overdue_3' | 'on_time';
  rentPayDate: number;
  bankTransactionVolume: number;
  mfsTransactionVolume: number;
  sellerType: 'wholesaler' | 'retailer';
  inventoryValue: number;
  productPurchasePrice: number;
  stockHistory: number;
  averageDailySales: number;
  lastMonthSales: number;
  salesHistory: number;
  cashOnDelivery: number;
  otherIncome: number;
  totalExpense: number;
  salaryExpense: number;
  rentUtilityExpense: number;
  expenseHistory: number;
  deliveriesCount: number;
  personalExpense: number;
  previousOccupation: 'same' | 'different';
  residencyStatus: 'permanent' | 'temporary';
  yearsOfResidency: number;
  guarantorCategory: 'strong' | 'medium' | 'weak';
  yearsOfOperation: number;
  tradeLicenseAge: number;
  rentDeedPeriod: number;
  rentAdvance: number;

  // Credit Ratios
  grossProfit: number;
  totalRevenue: number;
  averageExpenses: number;
  salesHistory6M: number;
  monthlyInstallments: number;
  totalDebt: number;
  totalAssets: number;
  monthlyInterest: number;
  cashEquivalent: number;
  currentLiability: number;
  income: number;
  otherIncomeRatio: number;
  personalExpensesRatio: number;
  businessType: 'wholesaler' | 'retailer';
}

const CreditApplicationPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    borrowerId: 'borrower_' + Date.now(),
    applicationId: 'app_' + Date.now(),
    fiNature: 'bank',
    repaymentAmount: 0,
    defaultTime: 'on_time',
    rentPayDate: 15,
    bankTransactionVolume: 0,
    mfsTransactionVolume: 0,
    sellerType: 'retailer',
    inventoryValue: 0,
    productPurchasePrice: 0,
    stockHistory: 0,
    averageDailySales: 0,
    lastMonthSales: 0,
    salesHistory: 0,
    cashOnDelivery: 0,
    otherIncome: 0,
    totalExpense: 0,
    salaryExpense: 0,
    rentUtilityExpense: 0,
    expenseHistory: 0,
    deliveriesCount: 0,
    personalExpense: 0,
    previousOccupation: 'same',
    residencyStatus: 'permanent',
    yearsOfResidency: 0,
    guarantorCategory: 'medium',
    yearsOfOperation: 0,
    tradeLicenseAge: 0,
    rentDeedPeriod: 0,
    rentAdvance: 0,
    grossProfit: 0,
    totalRevenue: 0,
    averageExpenses: 0,
    salesHistory6M: 0,
    monthlyInstallments: 0,
    totalDebt: 0,
    totalAssets: 0,
    monthlyInterest: 0,
    cashEquivalent: 0,
    currentLiability: 0,
    income: 0,
    otherIncomeRatio: 0,
    personalExpensesRatio: 0,
    businessType: 'retailer'
  });

  const steps = [
    { id: 1, title: 'Personal Information', icon: '👤' },
    { id: 2, title: 'Business Details', icon: '🏪' },
    { id: 3, title: 'Financial Information', icon: '💰' },
    { id: 4, title: 'Credit History', icon: '📊' },
    { id: 5, title: 'Review & Submit', icon: '✅' }
  ];

  const handleInputChange = (field: keyof ApplicationData, value: string | number) => {
    setApplicationData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Navigate to results page
      navigate('/application/result', {
        state: {
          applicationId: applicationData.applicationId,
          status: 'success'
        }
      });
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Borrower ID</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.borrowerId}
                  onChange={(e) => handleInputChange('borrowerId', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Application ID</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.applicationId}
                  onChange={(e) => handleInputChange('applicationId', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">FI Nature</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.fiNature}
                  onChange={(e) => handleInputChange('fiNature', e.target.value)}
                >
                  <option value="suppliers">Suppliers</option>
                  <option value="mfi">MFI</option>
                  <option value="nbfi">NBFI</option>
                  <option value="bank">Bank</option>
                  <option value="drutoloan">Drutoloan</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Repayment Amount (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.repaymentAmount}
                  onChange={(e) => handleInputChange('repaymentAmount', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Default Status</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.defaultTime}
                  onChange={(e) => handleInputChange('defaultTime', e.target.value)}
                >
                  <option value="on_time">On Time</option>
                  <option value="overdue_3">Overdue 3 Days</option>
                  <option value="overdue_7">Overdue 7 Days</option>
                  <option value="default">Default</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Rent Pay Date</label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.rentPayDate}
                  onChange={(e) => handleInputChange('rentPayDate', parseInt(e.target.value) || 15)}
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Seller Type</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.sellerType}
                  onChange={(e) => handleInputChange('sellerType', e.target.value)}
                >
                  <option value="retailer">Retailer</option>
                  <option value="wholesaler">Wholesaler</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Inventory Value (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.inventoryValue}
                  onChange={(e) => handleInputChange('inventoryValue', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Average Daily Sales (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.averageDailySales}
                  onChange={(e) => handleInputChange('averageDailySales', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Last Month Sales (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.lastMonthSales}
                  onChange={(e) => handleInputChange('lastMonthSales', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Total Expense (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.totalExpense}
                  onChange={(e) => handleInputChange('totalExpense', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Years of Operation</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.yearsOfOperation}
                  onChange={(e) => handleInputChange('yearsOfOperation', parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Gross Profit (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.grossProfit}
                  onChange={(e) => handleInputChange('grossProfit', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Total Revenue (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.totalRevenue}
                  onChange={(e) => handleInputChange('totalRevenue', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Monthly Installments (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.monthlyInstallments}
                  onChange={(e) => handleInputChange('monthlyInstallments', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Total Debt (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.totalDebt}
                  onChange={(e) => handleInputChange('totalDebt', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Total Assets (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.totalAssets}
                  onChange={(e) => handleInputChange('totalAssets', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Monthly Interest (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.monthlyInterest}
                  onChange={(e) => handleInputChange('monthlyInterest', parseFloat(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Bank Transaction Volume (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.bankTransactionVolume}
                  onChange={(e) => handleInputChange('bankTransactionVolume', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">MFS Transaction Volume (BDT)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.mfsTransactionVolume}
                  onChange={(e) => handleInputChange('mfsTransactionVolume', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Residency Status</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.residencyStatus}
                  onChange={(e) => handleInputChange('residencyStatus', e.target.value)}
                >
                  <option value="permanent">Permanent</option>
                  <option value="temporary">Temporary</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Years of Residency</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.yearsOfResidency}
                  onChange={(e) => handleInputChange('yearsOfResidency', parseInt(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Guarantor Category</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.guarantorCategory}
                  onChange={(e) => handleInputChange('guarantorCategory', e.target.value)}
                >
                  <option value="strong">Strong</option>
                  <option value="medium">Medium</option>
                  <option value="weak">Weak</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Trade License Age (years)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={applicationData.tradeLicenseAge}
                  onChange={(e) => handleInputChange('tradeLicenseAge', parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-blue-600 mr-2" />
                <p className="text-blue-800">
                  Please review all information before submitting. Once submitted, the application will be processed for credit scoring.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Personal Information</h4>
                <div className="text-sm space-y-1">
                  <p><span className="font-medium">Borrower ID:</span> {applicationData.borrowerId}</p>
                  <p><span className="font-medium">FI Nature:</span> {applicationData.fiNature.toUpperCase()}</p>
                  <p><span className="font-medium">Repayment Amount:</span> BDT {applicationData.repaymentAmount.toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Business Details</h4>
                <div className="text-sm space-y-1">
                  <p><span className="font-medium">Seller Type:</span> {applicationData.sellerType}</p>
                  <p><span className="font-medium">Average Daily Sales:</span> BDT {applicationData.averageDailySales.toLocaleString()}</p>
                  <p><span className="font-medium">Years of Operation:</span> {applicationData.yearsOfOperation}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Financial Information</h4>
                <div className="text-sm space-y-1">
                  <p><span className="font-medium">Total Revenue:</span> BDT {applicationData.totalRevenue.toLocaleString()}</p>
                  <p><span className="font-medium">Monthly Installments:</span> BDT {applicationData.monthlyInstallments.toLocaleString()}</p>
                  <p><span className="font-medium">Total Assets:</span> BDT {applicationData.totalAssets.toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Credit History</h4>
                <div className="text-sm space-y-1">
                  <p><span className="font-medium">Bank Transactions:</span> BDT {applicationData.bankTransactionVolume.toLocaleString()}</p>
                  <p><span className="font-medium">Guarantor:</span> {applicationData.guarantorCategory}</p>
                  <p><span className="font-medium">Trade License Age:</span> {applicationData.tradeLicenseAge} years</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Credit Application</h1>
          <p className="mt-2 text-gray-600">Complete your application for credit scoring and loan eligibility assessment</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  step.id <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step.id < currentStep ? <CheckCircle className="h-5 w-5" /> : <span>{step.icon}</span>}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    step.id <= currentStep ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    step.id < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Step {currentStep}: {steps[currentStep - 1]?.title}
            </h2>
          </div>

          <div className="p-6">
            {renderStepContent()}
          </div>

          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {currentStep < steps.length ? (
                <button
                  onClick={nextStep}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 flex items-center"
                >
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Calculator className="mr-2 h-4 w-4" />
                  Submit Application
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditApplicationPage;