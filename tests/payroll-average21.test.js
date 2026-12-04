import test from 'node:test';
import assert from 'node:assert/strict';
import {buildAverage21Rate} from '../lib/payroll-learning-calibration.js';
import {buildPayrollLearningSnapshot} from '../lib/payroll-learning.js';
import {reportComponents,salaryForecastBreakdown,calculateSalaryForecastCore} from '../lib/salary.js';
import {parsePayslipComponents} from '../lib/payslip.js';
import {SALARY_2026} from '../config/salary-2026.js';

const forecast={payoutMonth:'2026-10',reportMonth:'2026-08',reportItems:[{code:'5161'},{code:'5162'}],components:{average21Days:10,average21Amount:0}};
const actual={month:'2026-10',components:{average21:31.2,hasVariableDetail:true}};

test('payslip parser treats §21 average pay as variable detail',()=>{
  const parsed=parsePayslipComponents('Durchschnitt § 21 10,00 31,20');
  assert.equal(parsed.average21,31.2);
  assert.equal(parsed.hasVariableDetail,true);
});

test('learning snapshot links a matching retro amount to forecast day count',()=>{
  const snapshot=buildPayrollLearningSnapshot({
    forecast,
    actual:{month:'2026-10',components:{hasVariableDetail:false}},
    payslips:[{month:'2026-10',retroPeriods:[{month:'2026-08',components:{average21:31.2}}]}]
  });
  const row=snapshot.rows.find(item=>item.key==='average21');
  assert.equal(row.actual,31.2);
  assert.equal(row.expectedDays,10);
  assert.equal(row.ratePerDay,3.12);
});

test('calibration uses consistent historical rates and rejects wide spread',()=>{
  const consistent=buildAverage21Rate([{rows:[{key:'average21',expectedDays:10,actual:31.2}]},{rows:[{key:'average21',expectedDays:5,actual:15.6}]}]);
  assert.equal(consistent.rate,3.12);
  assert.equal(consistent.applicable,true);
  assert.equal(consistent.confidence,'stabil');
  const inconsistent=buildAverage21Rate([{rows:[{key:'average21',expectedDays:10,actual:31.2}]},{rows:[{key:'average21',expectedDays:10,actual:40}]}]);
  assert.equal(inconsistent.applicable,false);
  assert.equal(inconsistent.rate,null);
});

test('§21 days remain unpriced without evidence and are provisional when calibrated',()=>{
  const unknown=reportComponents({items:[{code:'5161',hours:2}]});
  assert.equal(unknown.average21Amount,0);
  assert.equal(unknown.needsReview,true);
  assert.equal(unknown.unpriced[0].amount,null);
  const learned=reportComponents({average21Calibration:{applicable:true,rate:3.12,observations:2,confidence:'stabil'},items:[{code:'5161',hours:2}]});
  assert.equal(learned.average21Amount,6.24);
  assert.equal(learned.taxableExtra,6.24);
  assert.equal(learned.needsReview,true);
  assert.equal(salaryForecastBreakdown({average21Calibration:{applicable:true,rate:3.12,observations:2,confidence:'stabil'},items:[{code:'5161',hours:2}]}).timeSurcharges.at(-1).amount,6.24);
  const forecastValue=calculateSalaryForecastCore({average21Calibration:{applicable:true,rate:3.12,observations:2},items:[{code:'5161',hours:2}]},{wageTax:0,churchTax:0,solidarity:0});
  assert.equal(forecastValue.totalGross,SALARY_2026.fixed.gross+6.24);
});
