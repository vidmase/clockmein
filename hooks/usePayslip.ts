import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useState } from 'react';
import { PaymentDetails } from '@/lib/payment-calculations';
import { PostgrestError } from '@supabase/supabase-js';

export function usePayslip() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<PostgrestError | null>(null);
  const supabase = createClientComponentClient();

  const generateAndSavePayslip = async (paymentDetails: PaymentDetails) => {
    setIsGenerating(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('payslips')
        .insert([{
          user_id: user.id,
          tax_period: paymentDetails.taxPeriod,
          tax_year: paymentDetails.taxYear,
          pay_date: new Date().toISOString(),
          standard_hours: paymentDetails.standardHours,
          overtime_hours: paymentDetails.overtimeHours,
          standard_pay: paymentDetails.standardPay,
          overtime_pay: paymentDetails.overtimePay,
          total_gross: paymentDetails.totalGrossPay,
          tax_amount: paymentDetails.incomeTax,
          ni_amount: paymentDetails.niContribution,
          pension_amount: paymentDetails.pensionContribution,
          net_pay: paymentDetails.finalNetPay
        }]);

      if (error) throw error;
      return true;
    } catch (err) {
      const error = err as PostgrestError;
      setError(error);
      return false;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateAndSavePayslip,
    isGenerating,
    error
  };
} 