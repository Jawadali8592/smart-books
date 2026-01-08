'use client';

import BUSSINESSOVERVIEW from '@/insightsutils/BUSSINESSOVERVIEW';

import FILTERRECEIVABLESAGING from '@/insightsutils/FILTERRECEIVABLESAGING';

import NAME from '@/insightsutils/NAME';
import PROFITLOSSHEADER from '@/insightsutils/PROFITLOSSHEADER';
import RECEIVABLESAGINGACCURAL from '@/insightsutils/RECEIVABLESAGINGACCURAL';
import RECEIVABLESAGINGREPORTS from '@/insightsutils/RECEIVABLESAGINGREPORTS';

export default function page() {
    return (
        <div className="mx-auto max-w-[1400px]  px-10">
            <PROFITLOSSHEADER pageTitle=" Accounts Recivebles" />
            <div className="bg-white p-6 shadow-signshadow ">
                <BUSSINESSOVERVIEW text="AR Aging Summary By Invoice Due DateAs of" />
                <RECEIVABLESAGINGACCURAL />
                <FILTERRECEIVABLESAGING />
                <NAME pagehead="AR Aging Summary By Invoice Due Date" />
                <div className="w-full overflow-x-auto">
                    <div className="min-w-[1000px]">
                        <RECEIVABLESAGINGREPORTS />
                    </div>
                </div>
            </div>
        </div>
    );
}
