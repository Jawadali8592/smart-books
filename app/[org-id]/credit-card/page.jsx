import BillHeader from '@/components/bill-utils/BillHeader'
import CreditCardHeader from '@/components/credit-card-utils/CreditCardHeader'
import CreditCardMainform from '@/components/credit-card-utils/CreditCardMainform'
import React from 'react'

export default function page() {
  return (
    <div>
    <CreditCardHeader/>
    <CreditCardMainform/>
    </div>
  )
}
