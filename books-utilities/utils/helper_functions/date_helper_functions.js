export function convert_date(isoDate) {
    if (isoDate) {
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, '0'); // Adds leading zero to day
        const month = date.toLocaleString('default', { month: 'short' }); // Short month name
        const year = date.getFullYear();

        return `${day} ${month} ${year}`;
    } else {
        return null;
    }
}


export function checkDateGap(dates) {
    let [date1, date2] = dates.map((date) => new Date(date));

    // If only one date is provided, add the second date one year later
    if (!date2) {
        date2 = new Date(date1);
        date2.setFullYear(date2.getFullYear() + 1);
    }

    // Ensure date2 is greater than date1
    if (date1 >= date2) {
        return {
            isValid: false,
            dateRange: [],
        };
    }

    // Calculate the difference in years and months
    const yearDifference = date2.getFullYear() - date1.getFullYear();
    const monthDifference = date2.getMonth() - date1.getMonth();
    const totalMonthsDifference = yearDifference * 12 + monthDifference;

    // Check if the dates are exactly 12 months apart
    const isOneYearGap = totalMonthsDifference === 12 && date1.getDate() === date2.getDate();

   

    return {
        isValid: isOneYearGap,
        dateRange: [date1.toISOString(), date2.toISOString()],
    };
}


export function generateDueDate_by_term(term, startDate) {
    const start = new Date(startDate); // Ensure it's a valid Date object
    if (isNaN(start.getTime())) {
      // throw new Error("Invalid starting date provided.");
      return null
    }
  
    let dueDate = new Date(start); // Clone the start date
  
    switch (term) {
      case "net_15":
        dueDate.setDate(start.getDate() + 15);
        break;
      case "net_30":
        dueDate.setDate(start.getDate() + 30);
        break;
      case "net_45":
        dueDate.setDate(start.getDate() + 45);
        break;
      case "net_60":
        dueDate.setDate(start.getDate() + 60);
        break;
      case "due_on_receipt":
        // Due date is the same as the start date
        dueDate = startDate;
        break;
      case "due_end_of_the_month":
        dueDate = new Date(start.getFullYear(), start.getMonth() + 1, 0); // Last day of current month
        break;
      case "due_end_of_next_month":
        dueDate = new Date(start.getFullYear(), start.getMonth() + 2, 0); // Last day of next month
        break;
      default:
        // throw new Error("Invalid payment term provided.");
        null
    }
  
    return dueDate;
  }
  