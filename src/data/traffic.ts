// Sum of monthly organic visit estimates by calendar year, beginning in 2019.
const namechk = [332614,337977,303170,594784,899040];
const chamber = [26365,187211,317273,566369,730329];
export const series = [
  {id:'combined', label:'Both sites', values:namechk.map((n,i)=>n+chamber[i])},
  {id:'namechk', label:'NameChk', values:namechk},
  {id:'chamber', label:'ChamberofCommerce.org', values:chamber},
];
