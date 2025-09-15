import { body } from 'express-validator';

export const validateCalculateCreditScore = [
  body('borrowerId')
    .notEmpty()
    .withMessage('Borrower ID is required')
    .isString()
    .withMessage('Borrower ID must be a string'),

  body('applicationId')
    .notEmpty()
    .withMessage('Application ID is required')
    .isString()
    .withMessage('Application ID must be a string'),

  // Data Points validation
  body('dataPoints.fiNature')
    .notEmpty()
    .withMessage('FI Nature is required')
    .isIn(['suppliers', 'mfi', 'nbfi', 'bank', 'drutoloan'])
    .withMessage('FI Nature must be one of: suppliers, mfi, nbfi, bank, drutoloan'),

  body('dataPoints.repaymentAmount')
    .notEmpty()
    .withMessage('Repayment amount is required')
    .isNumeric()
    .withMessage('Repayment amount must be a number'),

  body('dataPoints.defaultTime')
    .notEmpty()
    .withMessage('Default time is required')
    .isIn(['default', 'overdue_7', 'overdue_3', 'on_time'])
    .withMessage('Default time must be one of: default, overdue_7, overdue_3, on_time'),

  body('dataPoints.rentPayDate')
    .notEmpty()
    .withMessage('Rent pay date is required')
    .isNumeric()
    .withMessage('Rent pay date must be a number')
    .custom((value) => {
      if (value < 1 || value > 31) {
        throw new Error('Rent pay date must be between 1 and 31');
      }
      return true;
    }),

  body('dataPoints.bankTransactionVolume')
    .notEmpty()
    .withMessage('Bank transaction volume is required')
    .isNumeric()
    .withMessage('Bank transaction volume must be a number'),

  body('dataPoints.mfsTransactionVolume')
    .notEmpty()
    .withMessage('MFS transaction volume is required')
    .isNumeric()
    .withMessage('MFS transaction volume must be a number'),

  // Business Performance fields
  body('dataPoints.sellerType')
    .notEmpty()
    .withMessage('Seller type is required')
    .isIn(['wholesaler', 'retailer'])
    .withMessage('Seller type must be either wholesaler or retailer'),

  body('dataPoints.inventoryValue')
    .notEmpty()
    .withMessage('Inventory value is required')
    .isNumeric()
    .withMessage('Inventory value must be a number'),

  body('dataPoints.productPurchasePrice')
    .notEmpty()
    .withMessage('Product purchase price is required')
    .isNumeric()
    .withMessage('Product purchase price must be a number'),

  body('dataPoints.stockHistory')
    .notEmpty()
    .withMessage('Stock history is required')
    .isNumeric()
    .withMessage('Stock history must be a number'),

  body('dataPoints.averageDailySales')
    .notEmpty()
    .withMessage('Average daily sales is required')
    .isNumeric()
    .withMessage('Average daily sales must be a number'),

  body('dataPoints.lastMonthSales')
    .notEmpty()
    .withMessage('Last month sales is required')
    .isNumeric()
    .withMessage('Last month sales must be a number'),

  body('dataPoints.salesHistory')
    .notEmpty()
    .withMessage('Sales history is required')
    .isNumeric()
    .withMessage('Sales history must be a number'),

  body('dataPoints.cashOnDelivery')
    .notEmpty()
    .withMessage('Cash on delivery is required')
    .isNumeric()
    .withMessage('Cash on delivery must be a number'),

  body('dataPoints.otherIncome')
    .notEmpty()
    .withMessage('Other income is required')
    .isNumeric()
    .withMessage('Other income must be a number'),

  body('dataPoints.totalExpense')
    .notEmpty()
    .withMessage('Total expense is required')
    .isNumeric()
    .withMessage('Total expense must be a number'),

  body('dataPoints.salaryExpense')
    .notEmpty()
    .withMessage('Salary expense is required')
    .isNumeric()
    .withMessage('Salary expense must be a number'),

  body('dataPoints.rentUtilityExpense')
    .notEmpty()
    .withMessage('Rent utility expense is required')
    .isNumeric()
    .withMessage('Rent utility expense must be a number'),

  body('dataPoints.expenseHistory')
    .notEmpty()
    .withMessage('Expense history is required')
    .isNumeric()
    .withMessage('Expense history must be a number'),

  body('dataPoints.deliveriesCount')
    .notEmpty()
    .withMessage('Deliveries count is required')
    .isNumeric()
    .withMessage('Deliveries count must be a number'),

  // Compliance fields
  body('dataPoints.personalExpense')
    .notEmpty()
    .withMessage('Personal expense is required')
    .isNumeric()
    .withMessage('Personal expense must be a number'),

  body('dataPoints.previousOccupation')
    .notEmpty()
    .withMessage('Previous occupation is required')
    .isIn(['same', 'different'])
    .withMessage('Previous occupation must be either same or different'),

  body('dataPoints.residencyStatus')
    .notEmpty()
    .withMessage('Residency status is required')
    .isIn(['permanent', 'temporary'])
    .withMessage('Residency status must be either permanent or temporary'),

  body('dataPoints.yearsOfResidency')
    .notEmpty()
    .withMessage('Years of residency is required')
    .isNumeric()
    .withMessage('Years of residency must be a number'),

  body('dataPoints.guarantorCategory')
    .notEmpty()
    .withMessage('Guarantor category is required')
    .isIn(['strong', 'medium', 'weak'])
    .withMessage('Guarantor category must be one of: strong, medium, weak'),

  body('dataPoints.yearsOfOperation')
    .notEmpty()
    .withMessage('Years of operation is required')
    .isNumeric()
    .withMessage('Years of operation must be a number'),

  body('dataPoints.tradeLicenseAge')
    .notEmpty()
    .withMessage('Trade license age is required')
    .isNumeric()
    .withMessage('Trade license age must be a number'),

  body('dataPoints.rentDeedPeriod')
    .notEmpty()
    .withMessage('Rent deed period is required')
    .isNumeric()
    .withMessage('Rent deed period must be a number'),

  body('dataPoints.rentAdvance')
    .notEmpty()
    .withMessage('Rent advance is required')
    .isNumeric()
    .withMessage('Rent advance must be a number'),

  // Credit Ratios validation
  body('creditRatios.grossProfit')
    .notEmpty()
    .withMessage('Gross profit is required')
    .isNumeric()
    .withMessage('Gross profit must be a number'),

  body('creditRatios.totalRevenue')
    .notEmpty()
    .withMessage('Total revenue is required')
    .isNumeric()
    .withMessage('Total revenue must be a number'),

  body('creditRatios.averageExpenses')
    .notEmpty()
    .withMessage('Average expenses is required')
    .isNumeric()
    .withMessage('Average expenses must be a number'),

  body('creditRatios.salesHistory6M')
    .notEmpty()
    .withMessage('Sales history 6M is required')
    .isNumeric()
    .withMessage('Sales history 6M must be a number'),

  body('creditRatios.monthlyInstallments')
    .notEmpty()
    .withMessage('Monthly installments is required')
    .isNumeric()
    .withMessage('Monthly installments must be a number'),

  body('creditRatios.totalDebt')
    .notEmpty()
    .withMessage('Total debt is required')
    .isNumeric()
    .withMessage('Total debt must be a number'),

  body('creditRatios.totalAssets')
    .notEmpty()
    .withMessage('Total assets is required')
    .isNumeric()
    .withMessage('Total assets must be a number'),

  body('creditRatios.monthlyInterest')
    .notEmpty()
    .withMessage('Monthly interest is required')
    .isNumeric()
    .withMessage('Monthly interest must be a number'),

  body('creditRatios.cashEquivalent')
    .notEmpty()
    .withMessage('Cash equivalent is required')
    .isNumeric()
    .withMessage('Cash equivalent must be a number'),

  body('creditRatios.currentLiability')
    .notEmpty()
    .withMessage('Current liability is required')
    .isNumeric()
    .withMessage('Current liability must be a number'),

  body('creditRatios.income')
    .notEmpty()
    .withMessage('Income is required')
    .isNumeric()
    .withMessage('Income must be a number'),

  body('creditRatios.otherIncome')
    .notEmpty()
    .withMessage('Other income is required')
    .isNumeric()
    .withMessage('Other income must be a number'),

  body('creditRatios.personalExpenses')
    .notEmpty()
    .withMessage('Personal expenses is required')
    .isNumeric()
    .withMessage('Personal expenses must be a number'),

  body('creditRatios.businessType')
    .notEmpty()
    .withMessage('Business type is required')
    .isIn(['wholesaler', 'retailer'])
    .withMessage('Business type must be either wholesaler or retailer'),

  body('borrowerAttributesScore')
    .optional()
    .isNumeric()
    .withMessage('Borrower attributes score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Borrower attributes score must be between 0 and 100');
      }
      return true;
    }),

  body('psychometricScore')
    .optional()
    .isNumeric()
    .withMessage('Psychometric score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Psychometric score must be between 0 and 100');
      }
      return true;
    }),

  body('weights.dataPointsWeight')
    .optional()
    .isNumeric()
    .withMessage('Data points weight must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Data points weight must be between 0 and 100');
      }
      return true;
    }),

  body('weights.creditRatiosWeight')
    .optional()
    .isNumeric()
    .withMessage('Credit ratios weight must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Credit ratios weight must be between 0 and 100');
      }
      return true;
    }),

  body('weights.borrowerAttributesWeight')
    .optional()
    .isNumeric()
    .withMessage('Borrower attributes weight must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Borrower attributes weight must be between 0 and 100');
      }
      return true;
    }),

  body('weights.psychometricWeight')
    .optional()
    .isNumeric()
    .withMessage('Psychometric weight must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Psychometric weight must be between 0 and 100');
      }
      return true;
    }),

  body('thresholds.minA')
    .optional()
    .isNumeric()
    .withMessage('Min A threshold must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Min A threshold must be between 0 and 100');
      }
      return true;
    }),

  body('thresholds.minB')
    .optional()
    .isNumeric()
    .withMessage('Min B threshold must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Min B threshold must be between 0 and 100');
      }
      return true;
    }),

  body('thresholds.minC')
    .optional()
    .isNumeric()
    .withMessage('Min C threshold must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Min C threshold must be between 0 and 100');
      }
      return true;
    }),

  body('thresholds.minR')
    .optional()
    .isNumeric()
    .withMessage('Min R threshold must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Min R threshold must be between 0 and 100');
      }
      return true;
    }),

  body('redFlags.*.code')
    .optional()
    .isString()
    .withMessage('Red flag code must be a string'),

  body('redFlags.*.type')
    .optional()
    .isIn(['hard', 'soft'])
    .withMessage('Red flag type must be either hard or soft'),

  body('redFlags.*.severity')
    .optional()
    .isNumeric()
    .withMessage('Red flag severity must be a number')
    .custom((value) => {
      if (value < 1 || value > 5) {
        throw new Error('Red flag severity must be between 1 and 5');
      }
      return true;
    }),

  body('redFlags.*.triggered')
    .optional()
    .isBoolean()
    .withMessage('Red flag triggered must be a boolean'),

  body('redFlags.*.suggestedAction')
    .optional()
    .isString()
    .withMessage('Red flag suggested action must be a string'),

  body('calculatedBy')
    .optional()
    .isString()
    .withMessage('Calculated by must be a string'),

  body('notes')
    .optional()
    .isString()
    .withMessage('Notes must be a string')
    .isLength({ max: 1000 })
    .withMessage('Notes must not exceed 1000 characters')
];

export const validateUpdateCreditScore = [
  body('dataPointsScore')
    .optional()
    .isNumeric()
    .withMessage('Data points score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Data points score must be between 0 and 100');
      }
      return true;
    }),

  body('creditRatiosScore')
    .optional()
    .isNumeric()
    .withMessage('Credit ratios score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Credit ratios score must be between 0 and 100');
      }
      return true;
    }),

  body('borrowerAttributesScore')
    .optional()
    .isNumeric()
    .withMessage('Borrower attributes score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Borrower attributes score must be between 0 and 100');
      }
      return true;
    }),

  body('psychometricScore')
    .optional()
    .isNumeric()
    .withMessage('Psychometric score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Psychometric score must be between 0 and 100');
      }
      return true;
    }),

  body('status')
    .optional()
    .isIn(['draft', 'final', 'challenged', 'overridden'])
    .withMessage('Status must be one of: draft, final, challenged, overridden'),

  body('reason')
    .optional()
    .isString()
    .withMessage('Reason must be a string')
    .isLength({ max: 500 })
    .withMessage('Reason must not exceed 500 characters')
];

export const validateValidateCalculation = [
  // Data Points validation (same as calculate validation but all required)
  body('dataPoints.fiNature')
    .notEmpty()
    .withMessage('FI Nature is required')
    .isIn(['suppliers', 'mfi', 'nbfi', 'bank', 'drutoloan'])
    .withMessage('FI Nature must be one of: suppliers, mfi, nbfi, bank, drutoloan'),

  body('dataPoints.repaymentAmount')
    .notEmpty()
    .withMessage('Repayment amount is required')
    .isNumeric()
    .withMessage('Repayment amount must be a number'),

  body('dataPoints.defaultTime')
    .notEmpty()
    .withMessage('Default time is required')
    .isIn(['default', 'overdue_7', 'overdue_3', 'on_time'])
    .withMessage('Default time must be one of: default, overdue_7, overdue_3, on_time'),

  body('dataPoints.rentPayDate')
    .notEmpty()
    .withMessage('Rent pay date is required')
    .isNumeric()
    .withMessage('Rent pay date must be a number')
    .custom((value) => {
      if (value < 1 || value > 31) {
        throw new Error('Rent pay date must be between 1 and 31');
      }
      return true;
    }),

  body('dataPoints.bankTransactionVolume')
    .notEmpty()
    .withMessage('Bank transaction volume is required')
    .isNumeric()
    .withMessage('Bank transaction volume must be a number'),

  body('dataPoints.mfsTransactionVolume')
    .notEmpty()
    .withMessage('MFS transaction volume is required')
    .isNumeric()
    .withMessage('MFS transaction volume must be a number'),

  // Business Performance fields
  body('dataPoints.sellerType')
    .notEmpty()
    .withMessage('Seller type is required')
    .isIn(['wholesaler', 'retailer'])
    .withMessage('Seller type must be either wholesaler or retailer'),

  body('dataPoints.inventoryValue')
    .notEmpty()
    .withMessage('Inventory value is required')
    .isNumeric()
    .withMessage('Inventory value must be a number'),

  body('dataPoints.productPurchasePrice')
    .notEmpty()
    .withMessage('Product purchase price is required')
    .isNumeric()
    .withMessage('Product purchase price must be a number'),

  body('dataPoints.stockHistory')
    .notEmpty()
    .withMessage('Stock history is required')
    .isNumeric()
    .withMessage('Stock history must be a number'),

  body('dataPoints.averageDailySales')
    .notEmpty()
    .withMessage('Average daily sales is required')
    .isNumeric()
    .withMessage('Average daily sales must be a number'),

  body('dataPoints.lastMonthSales')
    .notEmpty()
    .withMessage('Last month sales is required')
    .isNumeric()
    .withMessage('Last month sales must be a number'),

  body('dataPoints.salesHistory')
    .notEmpty()
    .withMessage('Sales history is required')
    .isNumeric()
    .withMessage('Sales history must be a number'),

  body('dataPoints.cashOnDelivery')
    .notEmpty()
    .withMessage('Cash on delivery is required')
    .isNumeric()
    .withMessage('Cash on delivery must be a number'),

  body('dataPoints.otherIncome')
    .notEmpty()
    .withMessage('Other income is required')
    .isNumeric()
    .withMessage('Other income must be a number'),

  body('dataPoints.totalExpense')
    .notEmpty()
    .withMessage('Total expense is required')
    .isNumeric()
    .withMessage('Total expense must be a number'),

  body('dataPoints.salaryExpense')
    .notEmpty()
    .withMessage('Salary expense is required')
    .isNumeric()
    .withMessage('Salary expense must be a number'),

  body('dataPoints.rentUtilityExpense')
    .notEmpty()
    .withMessage('Rent utility expense is required')
    .isNumeric()
    .withMessage('Rent utility expense must be a number'),

  body('dataPoints.expenseHistory')
    .notEmpty()
    .withMessage('Expense history is required')
    .isNumeric()
    .withMessage('Expense history must be a number'),

  body('dataPoints.deliveriesCount')
    .notEmpty()
    .withMessage('Deliveries count is required')
    .isNumeric()
    .withMessage('Deliveries count must be a number'),

  // Compliance fields
  body('dataPoints.personalExpense')
    .notEmpty()
    .withMessage('Personal expense is required')
    .isNumeric()
    .withMessage('Personal expense must be a number'),

  body('dataPoints.previousOccupation')
    .notEmpty()
    .withMessage('Previous occupation is required')
    .isIn(['same', 'different'])
    .withMessage('Previous occupation must be either same or different'),

  body('dataPoints.residencyStatus')
    .notEmpty()
    .withMessage('Residency status is required')
    .isIn(['permanent', 'temporary'])
    .withMessage('Residency status must be either permanent or temporary'),

  body('dataPoints.yearsOfResidency')
    .notEmpty()
    .withMessage('Years of residency is required')
    .isNumeric()
    .withMessage('Years of residency must be a number'),

  body('dataPoints.guarantorCategory')
    .notEmpty()
    .withMessage('Guarantor category is required')
    .isIn(['strong', 'medium', 'weak'])
    .withMessage('Guarantor category must be one of: strong, medium, weak'),

  body('dataPoints.yearsOfOperation')
    .notEmpty()
    .withMessage('Years of operation is required')
    .isNumeric()
    .withMessage('Years of operation must be a number'),

  body('dataPoints.tradeLicenseAge')
    .notEmpty()
    .withMessage('Trade license age is required')
    .isNumeric()
    .withMessage('Trade license age must be a number'),

  body('dataPoints.rentDeedPeriod')
    .notEmpty()
    .withMessage('Rent deed period is required')
    .isNumeric()
    .withMessage('Rent deed period must be a number'),

  body('dataPoints.rentAdvance')
    .notEmpty()
    .withMessage('Rent advance is required')
    .isNumeric()
    .withMessage('Rent advance must be a number'),

  // Credit Ratios validation
  body('creditRatios.grossProfit')
    .notEmpty()
    .withMessage('Gross profit is required')
    .isNumeric()
    .withMessage('Gross profit must be a number'),

  body('creditRatios.totalRevenue')
    .notEmpty()
    .withMessage('Total revenue is required')
    .isNumeric()
    .withMessage('Total revenue must be a number'),

  body('creditRatios.averageExpenses')
    .notEmpty()
    .withMessage('Average expenses is required')
    .isNumeric()
    .withMessage('Average expenses must be a number'),

  body('creditRatios.salesHistory6M')
    .notEmpty()
    .withMessage('Sales history 6M is required')
    .isNumeric()
    .withMessage('Sales history 6M must be a number'),

  body('creditRatios.monthlyInstallments')
    .notEmpty()
    .withMessage('Monthly installments is required')
    .isNumeric()
    .withMessage('Monthly installments must be a number'),

  body('creditRatios.totalDebt')
    .notEmpty()
    .withMessage('Total debt is required')
    .isNumeric()
    .withMessage('Total debt must be a number'),

  body('creditRatios.totalAssets')
    .notEmpty()
    .withMessage('Total assets is required')
    .isNumeric()
    .withMessage('Total assets must be a number'),

  body('creditRatios.monthlyInterest')
    .notEmpty()
    .withMessage('Monthly interest is required')
    .isNumeric()
    .withMessage('Monthly interest must be a number'),

  body('creditRatios.cashEquivalent')
    .notEmpty()
    .withMessage('Cash equivalent is required')
    .isNumeric()
    .withMessage('Cash equivalent must be a number'),

  body('creditRatios.currentLiability')
    .notEmpty()
    .withMessage('Current liability is required')
    .isNumeric()
    .withMessage('Current liability must be a number'),

  body('creditRatios.income')
    .notEmpty()
    .withMessage('Income is required')
    .isNumeric()
    .withMessage('Income must be a number'),

  body('creditRatios.otherIncome')
    .notEmpty()
    .withMessage('Other income is required')
    .isNumeric()
    .withMessage('Other income must be a number'),

  body('creditRatios.personalExpenses')
    .notEmpty()
    .withMessage('Personal expenses is required')
    .isNumeric()
    .withMessage('Personal expenses must be a number'),

  body('creditRatios.businessType')
    .notEmpty()
    .withMessage('Business type is required')
    .isIn(['wholesaler', 'retailer'])
    .withMessage('Business type must be either wholesaler or retailer'),

  body('borrowerAttributesScore')
    .optional()
    .isNumeric()
    .withMessage('Borrower attributes score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Borrower attributes score must be between 0 and 100');
      }
      return true;
    }),

  body('psychometricScore')
    .optional()
    .isNumeric()
    .withMessage('Psychometric score must be a number')
    .custom((value) => {
      if (value < 0 || value > 100) {
        throw new Error('Psychometric score must be between 0 and 100');
      }
      return true;
    })
];