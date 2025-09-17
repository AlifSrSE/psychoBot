import React, { useState } from 'react';
import {
  AlertTriangle,
  Eye,
  Filter,
  Download,
  Clock,
  Shield,
  AlertCircle,
  CheckCircle,
  XCircle,
  MessageSquare,
  Edit3,
  FileText,
  User
} from 'lucide-react';
import { RedFlag, ChallengeRecord, User as UserType } from '../../types';
import { format } from 'date-fns';
import Modal from '../common/Modal';

const RedFlagManagement: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'hard' | 'soft'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [selectedRedFlag, setSelectedRedFlag] = useState<RedFlag | null>(null);
  const [challengeReason, setChallengeReason] = useState('');
  const [newGrade, setNewGrade] = useState<'R' | 'A' | 'B' | 'C' | 'D'>('B');
  const [viewMode, setViewMode] = useState<'admin' | 'partner' | 'borrower'>('admin');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedFlagForDetails, setSelectedFlagForDetails] = useState<RedFlag | null>(null);

  // Mock current user - in real app this would come from auth context
  const currentUser: UserType = {
    id: 'user-1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'verification-officer',
    createdAt: '2024-01-01T00:00:00Z',
    lastActive: '2024-01-20T10:00:00Z',
    permissions: {
      canChallengeRedFlags: true,
      canApproveGradeChanges: false,
      canViewAllRedFlags: true,
      canExportData: true,
      canManageUsers: false
    }
  };

  const redFlags: RedFlag[] = [
    {
      id: 'flag-1',
      type: 'hard',
      category: 'credit-ratio',
      subcategory: 'DBR >= 60%',
      code: 'DBR_HIGH',
      message: 'Debt-to-Revenue ratio exceeds 60% threshold',
      severity: 5,
      triggered: true,
      timestamp: '2024-01-20T15:30:00Z',
      questionId: 'q-15',
      response: 'Monthly revenue: $5000, Monthly debt obligations: $3200',
      grade: 'R',
      autoReject: true,
      challengeable: true,
      challengeHistory: [],
      suggestedAction: 'Reject loan application due to high debt burden',
      borrowerMessage: 'Your debt-to-income ratio is too high. Consider reducing existing debts before applying.',
      partnerMessage: 'DBR_HIGH: Auto-reject due to debt-to-revenue ratio ≥60%. Consider debt restructuring options.'
    },
    {
      id: 'flag-2',
      type: 'soft',
      category: 'compliance',
      subcategory: 'Trade license < 2 years',
      code: 'TRADE_LICENSE_NEW',
      message: 'Trade license age is less than 2 years',
      severity: 3,
      triggered: true,
      timestamp: '2024-01-20T14:15:00Z',
      questionId: 'q-23',
      response: 'Trade license issued: 2023-06-15',
      grade: 'B',
      autoReject: false,
      challengeable: true,
      challengeHistory: [],
      suggestedAction: 'Cap grade at B, require additional guarantor or collateral',
      borrowerMessage: 'Your business is relatively new. Consider providing additional documentation of business stability.',
      partnerMessage: 'TRADE_LICENSE_NEW: Cap grade ≤B, require stronger guarantor or additional collateral.'
    },
    {
      id: 'flag-3',
      type: 'soft',
      category: 'others',
      subcategory: 'High customer concentration',
      code: 'CUSTOMER_CONCENTRATION',
      message: 'More than 50% sales depend on a single customer',
      severity: 2,
      triggered: true,
      timestamp: '2024-01-20T12:45:00Z',
      questionId: 'q-8',
      response: 'Top customer represents 65% of total sales',
      grade: 'B',
      autoReject: false,
      challengeable: true,
      challengeHistory: [],
      suggestedAction: 'Recommend diversifying customer base, consider lower loan amount',
      borrowerMessage: 'Try to diversify your customer base to reduce business risk.',
      partnerMessage: 'CUSTOMER_CONCENTRATION: High dependency risk. Consider 20% loan reduction and customer diversification plan.'
    },
    {
      id: 'flag-4',
      type: 'hard',
      category: 'sales-trends',
      subcategory: 'Revenue < Installment',
      code: 'REVENUE_LOW',
      message: 'Monthly revenue insufficient to cover installment obligations',
      severity: 5,
      triggered: true,
      timestamp: '2024-01-19T16:20:00Z',
      questionId: 'q-31',
      response: 'Monthly revenue: $2000, Required installment: $2500',
      grade: 'R',
      autoReject: true,
      challengeable: true,
      challengeHistory: [],
      suggestedAction: 'Reject loan - insufficient cash flow to service debt',
      borrowerMessage: 'Your current income is insufficient to cover the loan payments. Consider a smaller loan amount.',
      partnerMessage: 'REVENUE_LOW: Auto-reject due to insufficient cash flow. Revenue must exceed installment by minimum 20%.'
    },
    {
      id: 'flag-5',
      type: 'soft',
      category: 'repayment-behavior',
      subcategory: 'Late Payment Trend',
      code: 'LATE_REPAY_TREND',
      message: 'Borrower\'s repayment delays are gradually increasing',
      severity: 3,
      triggered: true,
      timestamp: '2024-01-18T10:30:00Z',
      questionId: 'q-45',
      response: 'Last 6 months: 3 days → 7 days → 15 days late',
      grade: 'B',
      autoReject: false,
      challengeable: true,
      challengeHistory: [],
      suggestedAction: 'Recommend shorter loan tenor, closer monitoring, or repayment reminders',
      borrowerMessage: 'Try to make payments on time to improve your credit profile.',
      partnerMessage: 'LATE_REPAY_TREND: Declining payment discipline. Consider shorter tenor ≤6 months with weekly monitoring.'
    },
    {
      id: 'flag-6',
      type: 'soft',
      category: 'bank-transactions',
      subcategory: 'Seasonal Business Pattern',
      code: 'SEASONAL_SPIKES',
      message: 'Bank deposits are clustered in certain months with low off-season inflows',
      severity: 2,
      triggered: true,
      timestamp: '2024-01-17T14:20:00Z',
      questionId: 'q-52',
      response: '80% of deposits occur in Nov-Feb, minimal activity Mar-Oct',
      grade: 'B',
      autoReject: false,
      challengeable: true,
      challengeHistory: [],
      suggestedAction: 'Suggest seasonal loan products (shorter tenor, balloon payments)',
      borrowerMessage: 'Consider seasonal loan products that match your business cycle.',
      partnerMessage: 'SEASONAL_SPIKES: Recommend seasonal loan structure with flexible repayment during peak season.'
    }
  ];

  const filteredRedFlags = redFlags.filter(flag => {
    if (selectedFilter !== 'all' && flag.type !== selectedFilter) return false;
    if (selectedCategory !== 'all' && flag.category !== selectedCategory) return false;
    return true;
  });

  const hardFlags = redFlags.filter(flag => flag.type === 'hard');
  const softFlags = redFlags.filter(flag => flag.type === 'soft');

  const getTypeColor = (type: 'hard' | 'soft') => {
    return type === 'hard'
      ? 'bg-red-100 text-red-800 border-red-200'
      : 'bg-orange-100 text-orange-800 border-orange-200';
  };

  const getGradeColor = (grade?: string) => {
    const colors = {
      'R': 'bg-red-100 text-red-800 border-red-300',
      'A': 'bg-green-100 text-green-800 border-green-300',
      'B': 'bg-blue-100 text-blue-800 border-blue-300',
      'C': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'D': 'bg-gray-100 text-gray-800 border-gray-300',
    };
    return colors[grade as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      'repayment-behavior': 'Repayment Behavior',
      'bank-transactions': 'Bank Transactions',
      'inventory-purchase': 'Inventory & Purchase',
      'sales-trends': 'Sales Trends',
      'expense-monitoring': 'Expense Monitoring',
      'data-integrity': 'Data Integrity',
      'compliance': 'Compliance',
      'credit-ratio': 'Credit Ratio',
      '5c': '5C Analysis',
      'others': 'Others'
    };
    return labels[category as keyof typeof labels] || category;
  };

  const getRedFlagCodeDescription = (code: string) => {
    const descriptions = {
      'LATE_REPAY_TREND': 'Repayment delays are gradually increasing',
      'SKIPPED_INSTALMENT': 'Missed or skipped installments detected',
      'PARTIAL_PAYMENTS': 'Repeated under-payments instead of full installments',
      'SEASONAL_SPIKES': 'Bank deposits clustered in certain months only',
      'INCONSISTENT_DEPOSITS': 'Reported sales do not match bank deposits',
      'CASH_HEAVY_FLOW': 'Excessive reliance on cash vs digital transactions',
      'HIGH_PURCHASE_LOW_STOCK': 'High purchases but inventory not increasing proportionately',
      'INVENTORY_BUILDUP': 'Stock growing while sales are flat/declining',
      'STOCK_SALES_GAP': 'Gap between stock reduction and recorded sales',
      'DECLINING_SALES_3M': 'Sales declined for 3+ consecutive months',
      'VOLATILE_SALES': 'Large fluctuations in monthly sales (>40% swings)',
      'UNREPORTED_SALES': 'Gaps in reported vs actual transaction activity',
      'EXPENSE_SPIKE_UNEXPLAINED': 'Sudden rise in expenses without matching sales growth',
      'HIGH_PERSONAL_EXPENSE': 'Personal expenses >35% of income',
      'SALARY_BURDEN_HIGH': 'Salary expenses unusually high vs revenue benchmark',
      'MISSING_DATA_FIELDS': 'Key required fields missing from application',
      'INCONSISTENT_REPORTING': 'Same data reported differently across periods',
      'DOC_MISMATCH': 'Document inconsistencies detected',
      'DBR_HIGH': 'Debt-to-Revenue ratio exceeds threshold',
      'REVENUE_LOW': 'Revenue insufficient for loan servicing',
      'TRADE_LICENSE_NEW': 'Trade license issued recently',
      'CUSTOMER_CONCENTRATION': 'High dependency on single customer'
    };
    return descriptions[code as keyof typeof descriptions] || code;
  };

  const handleChallengeRedFlag = (flag: RedFlag) => {
    setSelectedRedFlag(flag);
    setShowChallengeModal(true);
    setChallengeReason('');
    setNewGrade(flag.grade === 'R' ? 'B' : 'A');
  };

  const submitChallenge = () => {
    if (!selectedRedFlag || !challengeReason.trim()) return;

    const challengeRecord: ChallengeRecord = {
      id: `challenge-${Date.now()}`,
      challengedBy: currentUser.id,
      challengedAt: new Date().toISOString(),
      reason: challengeReason,
      originalGrade: selectedRedFlag.grade || 'B',
      newGrade: newGrade,
      status: 'pending'
    };

    // In real app, this would make an API call
    console.log('Challenge submitted:', challengeRecord);
    
    setShowChallengeModal(false);
    setSelectedRedFlag(null);
    setChallengeReason('');
  };

  const canChallengeFlag = (flag: RedFlag) => {
    return flag.challengeable &&
           (currentUser.permissions?.canChallengeRedFlags ||
            currentUser.role === 'super-admin');
  };

  const handleViewDetails = (flag: RedFlag) => {
    setSelectedFlagForDetails(flag);
    setShowDetailsModal(true);
  };

  const handleExportReport = async () => {
    try {
      // Generate PDF content
      const pdfContent = generateRedFlagReport();
      downloadRedFlagReport(pdfContent);
      alert('Red Flag Report exported successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    }
  };

  const generateRedFlagReport = () => {
    let content = 'RED FLAG MANAGEMENT REPORT\n\n';
    content += `Generated on: ${new Date().toLocaleDateString()}\n`;
    content += `Total Red Flags: ${redFlags.length}\n`;
    content += `Hard Red Flags: ${hardFlags.length}\n`;
    content += `Soft Red Flags: ${softFlags.length}\n\n`;

    content += 'DETAILED RED FLAG ANALYSIS\n';
    content += '='.repeat(50) + '\n\n';

    redFlags.forEach((flag, index) => {
      content += `${index + 1}. ${flag.subcategory}\n`;
      content += `   Type: ${flag.type.toUpperCase()} RED FLAG\n`;
      content += `   Code: ${flag.code}\n`;
      content += `   Category: ${getCategoryLabel(flag.category)}\n`;
      content += `   Severity: ${getSeverityLabel(flag.severity)} (${flag.severity}/5)\n`;
      content += `   Status: ${flag.triggered ? 'ACTIVE' : 'INACTIVE'}\n`;
      content += `   Grade Impact: ${flag.grade}\n`;
      content += `   Auto Reject: ${flag.autoReject ? 'YES' : 'NO'}\n`;
      content += `   Timestamp: ${format(new Date(flag.timestamp), 'MMM d, yyyy HH:mm')}\n`;

      if (flag.response) {
        content += `   Data: ${flag.response}\n`;
      }

      if (flag.suggestedAction) {
        content += `   Suggested Action: ${flag.suggestedAction}\n`;
      }

      content += '\n';
    });

    content += '\nSUMMARY STATISTICS\n';
    content += '='.repeat(30) + '\n';
    content += `Total Applications with Red Flags: ${redFlags.filter(f => f.triggered).length}\n`;
    content += `Average Severity Score: ${(redFlags.reduce((sum, f) => sum + f.severity, 0) / redFlags.length).toFixed(1)}/5\n`;
    content += `Most Common Category: ${getMostCommonCategory()}\n`;
    content += `Challenge Success Rate: 0% (0/0 challenges)\n`;

    return content;
  };

  const getMostCommonCategory = () => {
    const categoryCount: Record<string, number> = {};
    redFlags.forEach(flag => {
      categoryCount[flag.category] = (categoryCount[flag.category] || 0) + 1;
    });

    const mostCommon = Object.entries(categoryCount).sort(([,a], [,b]) => b - a)[0];
    return mostCommon ? getCategoryLabel(mostCommon[0]) : 'N/A';
  };

  const downloadRedFlagReport = (content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `red-flag-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 4) return 'text-red-600 bg-red-50 border-red-200';
    if (severity >= 3) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  const getSeverityLabel = (severity: number) => {
    if (severity >= 4) return 'Critical';
    if (severity >= 3) return 'High';
    if (severity >= 2) return 'Moderate';
    return 'Low';
  };


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Red Flag Management</h1>
          <p className="text-gray-600">Monitor and respond to critical lending risk alerts</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value as 'all' | 'hard' | 'soft')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="hard">Hard Red Flags</option>
            <option value="soft">Soft Red Flags</option>
          </select>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="repayment-behavior">Repayment Behavior</option>
            <option value="bank-transactions">Bank Transactions</option>
            <option value="inventory-purchase">Inventory & Purchase</option>
            <option value="sales-trends">Sales Trends</option>
            <option value="expense-monitoring">Expense Monitoring</option>
            <option value="data-integrity">Data Integrity</option>
            <option value="compliance">Compliance</option>
            <option value="credit-ratio">Credit Ratio</option>
            <option value="5c">5C Analysis</option>
            <option value="others">Others</option>
          </select>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as 'admin' | 'partner' | 'borrower')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="admin">Admin View</option>
            <option value="partner">Partner View</option>
            <option value="borrower">Borrower View</option>
          </select>
          <button
            onClick={handleExportReport}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-3 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Hard Red Flags</p>
              <p className="text-2xl font-bold text-gray-900">{hardFlags.length}</p>
              <p className="text-sm text-red-600">Auto-reject (R Grade)</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertCircle className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Soft Red Flags</p>
              <p className="text-2xl font-bold text-gray-900">{softFlags.length}</p>
              <p className="text-sm text-orange-600">Grade ≤B, Mitigations Required</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Challenges</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
              <p className="text-sm text-blue-600">Awaiting Review</p>
            </div>
          </div>
        </div>
      </div>

      {/* Red Flags List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Active Red Flags ({filteredRedFlags.length})</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {filteredRedFlags.map((flag) => (
            <div key={flag.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded border ${getTypeColor(flag.type)}`}>
                      {viewMode === 'borrower' ? 'ALERT' : `${flag.type.toUpperCase()} RED FLAG`}
                    </span>
                    {viewMode !== 'borrower' && flag.code && (
                      <span className="inline-flex px-2 py-1 text-xs font-mono bg-gray-100 text-gray-700 rounded">
                        {flag.code}
                      </span>
                    )}
                    {flag.grade && viewMode !== 'borrower' && (
                      <div className={`px-2 py-1 text-xs font-medium rounded border ${getGradeColor(flag.grade)}`}>
                        Grade {flag.grade}
                      </div>
                    )}
                    {flag.autoReject && viewMode !== 'borrower' && (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded bg-red-100 text-red-800">
                        AUTO-REJECT
                      </span>
                    )}
                    <span className="text-xs text-gray-500">{getCategoryLabel(flag.category)}</span>
                  </div>
                  
                  <h4 className="text-lg font-medium text-gray-900 mb-1">{flag.subcategory}</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    {viewMode === 'borrower' ? flag.borrowerMessage :
                     viewMode === 'partner' ? flag.partnerMessage : flag.message}
                  </p>
                  
                  {flag.response && viewMode === 'admin' && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-sm text-gray-700">
                        <strong>Data:</strong> {flag.response}
                      </p>
                    </div>
                  )}

                  {viewMode === 'admin' && flag.suggestedAction && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <p className="text-sm text-blue-700">
                        <strong>Suggested Action:</strong> {flag.suggestedAction}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{format(new Date(flag.timestamp), 'MMM d, yyyy HH:mm')}</span>
                    </div>
                    {flag.questionId && (
                      <span>Question ID: {flag.questionId}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {viewMode !== 'borrower' && (
                    <button
                      onClick={() => handleViewDetails(flag)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  )}
                  {viewMode === 'admin' && canChallengeFlag(flag) && (
                    <button
                      onClick={() => handleChallengeRedFlag(flag)}
                      className="px-3 py-1 text-sm bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-1"
                    >
                      <MessageSquare className="h-3 w-3" />
                      <span>Challenge</span>
                    </button>
                  )}
                  {viewMode === 'admin' && flag.adminOverride && (
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">
                      OVERRIDDEN
                    </span>
                  )}
                  {viewMode === 'borrower' ? (
                    <button className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      Learn More
                    </button>
                  ) : (
                    <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      {viewMode === 'partner' ? 'Review Case' : 'View Details'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Protocol Guidelines */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-red-900 mb-2">Red Flag Response Protocol</h4>
            <div className="text-red-700 space-y-2 text-sm">
              <div>
                <p><strong>Hard Red Flags (Auto-Reject / R Grade):</strong></p>
                <ul className="ml-4 list-disc space-y-1">
                  <li>Active default / NPL with lender</li>
                  <li>Revenue &lt; installment obligation</li>
                  <li>DBR ≥ 60%, Current liability ratio ≥ 60%</li>
                  <li>Profitability ratio below threshold</li>
                  <li>Business in blacklisted industry</li>
                </ul>
              </div>
              <div>
                <p><strong>Soft Red Flags (Cap grade ≤B, reduce amount, require mitigations):</strong></p>
                <ul className="ml-4 list-disc space-y-1">
                  <li>Weak guarantor, Years of operation &lt; 2 years</li>
                  <li>High customer/supplier concentration</li>
                  <li>Seasonal business risks</li>
                  <li>Poor record-keeping or digital footprint</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Challenge Modal */}
      <Modal
        isOpen={showChallengeModal}
        onClose={() => setShowChallengeModal(false)}
        title="Challenge Red Flag"
        size="md"
      >
        {selectedRedFlag && (
          <div className="p-6 space-y-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Red Flag Details</h4>
              <div className="space-y-2 text-sm">
                <p><strong>Type:</strong> {selectedRedFlag.type.toUpperCase()} Red Flag</p>
                <p><strong>Category:</strong> {getCategoryLabel(selectedRedFlag.category)}</p>
                <p><strong>Issue:</strong> {selectedRedFlag.subcategory}</p>
                <p><strong>Current Grade:</strong> {selectedRedFlag.grade}</p>
                <p><strong>Message:</strong> {selectedRedFlag.message}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Proposed New Grade
              </label>
              <select
                value={newGrade}
                onChange={(e) => setNewGrade(e.target.value as 'R' | 'A' | 'B' | 'C' | 'D')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="A">Grade A</option>
                <option value="B">Grade B</option>
                <option value="C">Grade C</option>
                <option value="D">Grade D</option>
                {selectedRedFlag.type === 'hard' && <option value="R">Grade R (Reject)</option>}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Challenge <span className="text-red-500">*</span>
              </label>
              <textarea
                value={challengeReason}
                onChange={(e) => setChallengeReason(e.target.value)}
                placeholder="Please provide detailed justification for the grade change..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-yellow-800">Challenge Review Process</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Your challenge will be reviewed by a Super Admin. The borrower's grade will remain unchanged
                    until the challenge is approved. You will be notified of the decision via email.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowChallengeModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={submitChallenge}
                disabled={!challengeReason.trim()}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <FileText className="h-4 w-4" />
                <span>Submit Challenge</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Red Flag Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Red Flag Details"
        size="lg"
      >
        {selectedFlagForDetails && (
          <div className="p-6 space-y-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{selectedFlagForDetails.subcategory}</h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded border ${getTypeColor(selectedFlagForDetails.type)}`}>
                  {selectedFlagForDetails.type.toUpperCase()} RED FLAG
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Code:</span>
                  <span className="ml-2 font-mono text-gray-900">{selectedFlagForDetails.code}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Category:</span>
                  <span className="ml-2 text-gray-900">{getCategoryLabel(selectedFlagForDetails.category)}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Severity:</span>
                  <span className="ml-2 text-gray-900">{getSeverityLabel(selectedFlagForDetails.severity)} ({selectedFlagForDetails.severity}/5)</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Status:</span>
                  <span className={`ml-2 font-medium ${selectedFlagForDetails.triggered ? 'text-red-600' : 'text-green-600'}`}>
                    {selectedFlagForDetails.triggered ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Grade Impact:</span>
                  <span className="ml-2 text-gray-900">{selectedFlagForDetails.grade}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Auto Reject:</span>
                  <span className={`ml-2 font-medium ${selectedFlagForDetails.autoReject ? 'text-red-600' : 'text-green-600'}`}>
                    {selectedFlagForDetails.autoReject ? 'YES' : 'NO'}
                  </span>
                </div>
                <div className="md:col-span-2">
                  <span className="font-medium text-gray-700">Timestamp:</span>
                  <span className="ml-2 text-gray-900">{format(new Date(selectedFlagForDetails.timestamp), 'MMM d, yyyy HH:mm')}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {selectedFlagForDetails.message}
                </p>
              </div>

              {selectedFlagForDetails.response && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Data Response</h4>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm text-blue-800">
                      <strong>Question ID:</strong> {selectedFlagForDetails.questionId}
                    </p>
                    <p className="text-sm text-blue-800 mt-1">
                      <strong>Response:</strong> {selectedFlagForDetails.response}
                    </p>
                  </div>
                </div>
              )}

              {selectedFlagForDetails.suggestedAction && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Suggested Action</h4>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-800">
                      {selectedFlagForDetails.suggestedAction}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Borrower Message</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {selectedFlagForDetails.borrowerMessage}
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Partner Message</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {selectedFlagForDetails.partnerMessage}
                  </p>
                </div>
              </div>

              {selectedFlagForDetails.challengeHistory && selectedFlagForDetails.challengeHistory.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Challenge History</h4>
                  <div className="space-y-2">
                    {selectedFlagForDetails.challengeHistory.map((challenge, index) => (
                      <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-medium text-yellow-800">
                              Challenge #{index + 1} - {challenge.status}
                            </p>
                            <p className="text-xs text-yellow-700 mt-1">
                              By: {challenge.challengedBy} on {format(new Date(challenge.challengedAt), 'MMM d, yyyy')}
                            </p>
                            <p className="text-sm text-yellow-800 mt-2">
                              {challenge.reason}
                            </p>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded ${
                            challenge.status === 'approved' ? 'bg-green-100 text-green-800' :
                            challenge.status === 'rejected' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {challenge.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              {canChallengeFlag(selectedFlagForDetails) && (
                <button
                  onClick={() => {
                    handleChallengeRedFlag(selectedFlagForDetails);
                    setShowDetailsModal(false);
                  }}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Challenge Flag</span>
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RedFlagManagement;