'use client';

import { useFlag } from '@unleash/nextjs/client';


export const useFeatureStatus = (tagName: string): boolean => {
  return useFlag(tagName); 
 console.log(useFlag(tagName))
};
