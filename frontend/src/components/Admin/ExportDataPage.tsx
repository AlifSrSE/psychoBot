import React, { useState } from 'react';
import { Download, FileText, Users, TrendingUp, AlertTriangle } from 'lucide-react';

const ExportDataPage: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<'all' | 'filtered'>('all');

  const mockUsers = [
    { id: '1', name: 'John Doe', creditScore: 75, grade: 'B', riskLevel: 'medium' },
    { id: '2', name: 'Jane Smith', creditScore: 85, grade: 'A', riskLevel: 'low' },
    { id: '3', name: 'Bob Johnson', creditScore: 65, grade: 'C', riskLevel: 'high' },
    { id: '4', name: 'Alice Brown', creditScore: 72, grade: 'B', riskLevel: 'medium' },
  ];

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Simulate PDF generation
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create a simple PDF-like structure (in a real app, use jsPDF or similar)
      const pdfContent = generatePDFContent();
      downloadPDF(pdfContent);

      alert('PDF exported successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const generatePDFContent = () => {
    let content = 'Credit Score Data Export\n\n';
    content += 'User Data:\n';
    content += 'Name\t\tCredit Score\tGrade\tRisk Level\n';
    content += '-'.repeat(50) + '\n';

    mockUsers.forEach(user => {
      content += `${user.name}\t\t${user.creditScore}\t\t${user.grade}\t\t${user.riskLevel}\n`;
    });

    content += '\n\nDetailed Calculations:\n\n';

    // Data Points Table
    content += 'Data Points Calculation:\n';
    content += 'Component\t\tScore\tMax Score\tPercentage\n';
    content += '-'.repeat(50) + '\n';
    content += 'Financial Discipline\t35\t\t100\t\t35%\n';
    content += 'Business Performance\t42\t\t100\t\t42%\n';
    content += 'Compliance\t\t18\t\t100\t\t18%\n';
    content += 'Total Data Points\t\t95\t\t100\t\t95%\n\n';

    // Credit Ratios Table
    content += 'Credit Ratios Calculation:\n';
    content += 'Ratio\t\tScore\tMax Score\tPercentage\n';
    content += '-'.repeat(50) + '\n';
    content += 'Profitability\t\t18\t\t22\t\t81.8%\n';
    content += 'Debt-Burden\t\t20\t\t20\t\t100%\n';
    content += 'Leverage\t\t15\t\t18\t\t83.3%\n';
    content += 'Interest/Income\t\t12\t\t12\t\t100%\n';
    content += 'Liquidity\t\t14\t\t16\t\t87.5%\n';
    content += 'Current Ratio\t\t9\t\t12\t\t75%\n';
    content += 'Total Credit Ratios\t88\t\t100\t\t88%\n\n';

    // 5C Attributes Table
    content += '5C Attributes Calculation:\n';
    content += 'Component\t\tScore\tMax Score\tPercentage\n';
    content += '-'.repeat(50) + '\n';
    content += 'Character\t\t22\t\t25\t\t88%\n';
    content += 'Capital\t\t13\t\t15\t\t86.7%\n';
    content += 'Capacity\t\t25\t\t30\t\t83.3%\n';
    content += 'Collateral\t\t20\t\t25\t\t80%\n';
    content += 'Conditions\t\t4\t\t5\t\t80%\n';
    content += 'Total 5C Score\t\t84\t\t100\t\t84%\n\n';

    // Psychometric Table
    content += 'Psychometric Calculation:\n';
    content += 'Component\t\tScore\tMax Score\tAdjustment\n';
    content += '-'.repeat(50) + '\n';
    content += 'Time Discipline\t\t18\t\t20\t\t+2\n';
    content += 'Impulse Planning\t\t15\t\t20\t\t+1\n';
    content += 'Honesty/Responsibility\t20\t\t20\t\t+3\n';
    content += 'Resilience\t\t16\t\t20\t\t+2\n';
    content += 'Future Orientation\t\t17\t\t20\t\t+2\n';
    content += 'Total Psychometric\t86\t\t100\t\t+10\n\n';

    // Final Grade Table
    content += 'Final Grade Calculation:\n';
    content += 'Component\t\tScore\tWeight\tContribution\n';
    content += '-'.repeat(50) + '\n';
    content += 'Data Points\t\t95\t\t0.30\t\t28.5\n';
    content += 'Credit Ratios\t\t88\t\t0.20\t\t17.6\n';
    content += '5C Attributes\t\t84\t\t0.48\t\t40.32\n';
    content += 'Psychometric\t\t86\t\t0.02\t\t1.72\n';
    content += 'Final Score\t\t\t\t\t88.14\n';
    content += 'Grade\t\t\t\t\tB\n';
    content += 'Grade Range\t\t\t\t\tB (51-64)\n';

    return content;
  };

  const downloadPDF = (content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credit-score-data-export-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Export Data</h1>
          <p className="text-gray-600">Export credit score data and calculations</p>
        </div>
        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Exporting...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Export PDF Report
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <Users className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold">User Data</h3>
          </div>
          <div className="space-y-3">
            {mockUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-600">Credit Score: {user.creditScore}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.grade === 'A' ? 'bg-green-100 text-green-800' :
                    user.grade === 'B' ? 'bg-blue-100 text-blue-800' :
                    user.grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    Grade {user.grade}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{user.riskLevel} risk</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <FileText className="h-5 w-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold">Export Options</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Export Type</label>
              <select
                value={exportType}
                onChange={(e) => setExportType(e.target.value as 'all' | 'filtered')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Users</option>
                <option value="filtered">Filtered Users</option>
              </select>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Report Includes:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• User information (Name, Credit Score, Grade)</li>
                <li>• Data Points calculation breakdown</li>
                <li>• Credit Ratios analysis</li>
                <li>• 5C Attributes assessment</li>
                <li>• Psychometric test results</li>
                <li>• Final grade calculation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <TrendingUp className="h-5 w-5 text-purple-600 mr-2" />
          <h3 className="text-lg font-semibold">Sample Calculation Breakdown</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 border rounded-lg">
            <h4 className="font-medium text-gray-900">Data Points</h4>
            <p className="text-2xl font-bold text-blue-600">95/100</p>
            <p className="text-sm text-gray-600">95% score</p>
          </div>
          <div className="text-center p-4 border rounded-lg">
            <h4 className="font-medium text-gray-900">Credit Ratios</h4>
            <p className="text-2xl font-bold text-green-600">88/100</p>
            <p className="text-sm text-gray-600">88% score</p>
          </div>
          <div className="text-center p-4 border rounded-lg">
            <h4 className="font-medium text-gray-900">5C Attributes</h4>
            <p className="text-2xl font-bold text-purple-600">84/100</p>
            <p className="text-sm text-gray-600">84% score</p>
          </div>
          <div className="text-center p-4 border rounded-lg">
            <h4 className="font-medium text-gray-900">Final Score</h4>
            <p className="text-2xl font-bold text-orange-600">88.14</p>
            <p className="text-sm text-gray-600">Grade B</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportDataPage;