const get_invoice_status_html = (params , color_type) => {
    // Convert params to lowercase to make the comparison case-insensitive
    let bgortext = color_type || 'bg'
    const status = params;
    let colorClass = '';

    // Determine the color based on the status
    switch (status) {
        case 'paid':
            colorClass = `${bgortext}-success px-2 p-1`;
            break;
        case 'published':
            colorClass = `${bgortext}-success px-2 p-1`;
            break;
        case 'overdue':
            colorClass = `${bgortext}-danger px-2 p-1`;
            break;
        case 'sent':
            colorClass = `${bgortext}-primary px-2 p-1`;
            break;
        case 'partial paid':
            colorClass = `${bgortext}-danger px-2 p-1`;
            break;
        case 'draft':
            colorClass = `${bgortext}-[#888ea8] px-2 p-1`;
            break;
        case 'void':
            colorClass = `${bgortext}-[#888ea8]`;
            break;
        default:
            colorClass = 'text-black'; // Fallback for unknown statuses
    }

    // Return the HTML with the dynamic color and uppercase text
    return (
        <>
            <span className={`${colorClass} rounded-md   font-inter text-sm  font-semibold capitalize ${bgortext == 'bg' ? 'text-white' : '' }`}>{params}</span>
        </>
    );
};

export { get_invoice_status_html };
