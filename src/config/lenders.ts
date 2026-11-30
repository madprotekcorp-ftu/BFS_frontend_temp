// Banking and lending network shown on the website, taken from the BFS flyer.
// Logos are the institutions' official marks, sourced from their Wikipedia/Wikimedia Commons pages
// and stored locally in /public/lenders. They are trademarks of their owners: BFS should confirm it is
// permitted to display them, and must not describe these as partners or tie-ups without written confirmation.

export interface Lender {
  name: string
  /** Path to a verified logo in /public/lenders, if supplied. */
  logo?: string
}

/** Public-folder path that also works when the site is served from a sub-path. */
const asset = (path: string) => import.meta.env.BASE_URL + path

export const lenders: Lender[] = [
  { name: 'SBI', logo: asset('lenders/sbi.svg') },
  { name: 'ICICI Bank', logo: asset('lenders/icici-bank.png') },
  { name: 'HDFC Bank', logo: asset('lenders/hdfc-bank.svg') },
  { name: 'Axis Bank', logo: asset('lenders/axis-bank.svg') },
  { name: 'Kotak Mahindra Bank', logo: asset('lenders/kotak-mahindra-bank.svg') },
  { name: 'Bank of Baroda', logo: asset('lenders/bank-of-baroda.svg') },
  { name: 'Federal Bank', logo: asset('lenders/federal-bank.svg') },
  { name: 'Karnataka Bank', logo: asset('lenders/karnataka-bank.png') },
  { name: 'IndusInd Bank', logo: asset('lenders/indusind-bank.svg') },
  { name: 'Punjab National Bank', logo: asset('lenders/punjab-national-bank.svg') },
  { name: 'Canara Bank', logo: asset('lenders/canara-bank.png') },
  { name: 'Union Bank of India', logo: asset('lenders/union-bank-of-india.svg') },
  { name: 'YES Bank', logo: asset('lenders/yes-bank.svg') },
  { name: 'RBL Bank', logo: asset('lenders/rbl-bank.png') },
  { name: 'Equitas Small Finance Bank', logo: asset('lenders/equitas-small-finance-bank.png') },
  { name: 'Ujjivan Small Finance Bank', logo: asset('lenders/ujjivan-small-finance-bank.png') },
  { name: 'Tata Capital', logo: asset('lenders/tata-capital.png') },
  { name: 'IDBI Bank', logo: asset('lenders/idbi-bank.svg') },
  { name: 'Indian Bank', logo: asset('lenders/indian-bank.png') },
  { name: 'South Indian Bank', logo: asset('lenders/south-indian-bank.svg') },
  { name: 'AU Small Finance Bank', logo: asset('lenders/au-small-finance-bank.svg') },
  { name: 'Bandhan Bank', logo: asset('lenders/bandhan-bank.svg') },
  { name: 'Indian Overseas Bank', logo: asset('lenders/indian-overseas-bank.svg') },
]
