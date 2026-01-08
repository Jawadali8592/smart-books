


export default function PROFITLOSSHEADER({ pageTitle = 'Profit and Loss', }) {
   

    

    return (
        <div className="py-4">
            <div className="items-center justify-between pr-3 md:flex">
                <div>
                    {' '}
                    <h4 className="text-[14px] font-semibold">
                        <span className="text-primary">Reports </span> . {pageTitle}
                    </h4>
                </div>

            </div>
        </div>
    );
}
