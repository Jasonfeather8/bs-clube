import { useMutation } from '@tanstack/react-query';
import { emailService } from '../services/emailService';
import { TestEmailInput, TestEmailResult } from '../types';

export function useSendTestEmail() {
  return useMutation<TestEmailResult, Error, TestEmailInput>({
    mutationFn: (input) => emailService.sendTestEmail(input),
  });
}
