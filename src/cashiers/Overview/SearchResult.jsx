import { Banknote, Building2, CircleCheck,  Coins, Eye, IdCard, MapPin, Phone, ReceiptText, TrendingUpIcon, User, User2, Wallet, Wallet2, X } from 'lucide-react'
import React, { useState } from 'react'

function SearchResult({data,OnClose}) {
  
  const  [isViewscheduleHistoryOpen,setisViewScheduleHistoryOpen]=useState(null);
  const   [selectedLoan,setSelectedLoan]=useState({});

  const ViewHistory =(loaninf)=>{
   setSelectedLoan(loaninf);
   setisViewScheduleHistoryOpen(true);
  }


  const CloseModel= ()=>{
    setSelectedLoan({});
    setisViewScheduleHistoryOpen(null);
  }


  const FormatDate= (date)=>{
    if(!date) return;
    return date.split('T')[0].split('-').reverse().join('/')
  }


  const statusBadge=(status)=>{
    if(!status) return 
    switch(status){
      case 'active':return 'bg-green-600 text-white border-none outline-none px-4   rounded-sm py-1'
      break;
      case 'paid': return 'bg-blue-600 text-white border-none outline-none px-5   rounded-sm py-1'
      break;

      case'defaulted': return 'bg-red-100 border border-red-600  text-red-500 animate-pulse  px-3   rounded-sm py-1'
    }
  }

  const historyBadge= (his)=>{
     if(!his) return 
     switch (his) {
      case 'partial_paid': return 'text-yellow-500'
        break;
    case 'overdue': return 'text-red-600'    
    break;
    
      default:
        break;
     }
  }

  return (
    <div className='fixed inset-0 z-60 flex justify-center bg-black/60 p-4'>
      
        <div onClick={(e)=>e.stopPropagation()} className=' bg-white w-full max-w-7xl rounded-sm p-4'>
              <div className='flex justify-end'>
            <button onClick={OnClose} className='bg-gray-200 p-1 rounded-full text-gray-700 cursor-pointer'
         ><X size={18}/></button>
        </div>

          <div className='overflow-auto h-full'>
 
        <div>
         <div className='p-4 border mt-6  rounded-sm border-gray-200'>
        
            <div className='flex  items-center gap-2'>
             <span className='p-2 rounded-full bg-blue-500 text-white items-center'><User2 size={25}/></span>
             <h2 className='text-2xl uppercase font-bold text-gray-900'>{data.clientName.map((n)=>n).join( ' / ')}</h2>
             </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-4 space-y-3'>
                <div>
                  <span className='flex gap-1 text-gray-800 text-[15px] items-center font-semibold'><IdCard size={18}/><h2>NIN ID</h2></span>
                  <h2 className='text-gray-800 text-[15px]'>{data.ninId}</h2>
                </div>

                <div>
                  <span className='flex gap-1 text-gray-800 text-[15px] items-center font-semibold'><MapPin size={18}/><h2>Client address</h2></span>
                  <h2 className='text-gray-800 text-[15px]'>{data.clientAddress.map((a)=>a).join(' / ')}</h2>
                </div>

                <div>
                <span className='flex gap-1 text-gray-800 text-[15px] items-center font-semibold'><Phone size={18}/> Contacts</span>
                <h2 className='text-gray-800 text-[15px]'>{data.phone.map((p)=>p).join( ' / ')}</h2>
                </div>

              <div>
                <span className='flex gap-1 text-gray-800 text-[15px] items-center font-semibold'><Building2 size={18}/> Found In</span>
                <span className='flex gap-1'>
                <h2 className='text-gray-800 text-[12px] font-bold'>{data.stats.FoundIn}</h2>
                <p className='text-green-500 font-bold text-[12px]  uppercase'>{Number(data.stats.FoundIn)>1&&Number(data.stats.FoundIn)!==0 ? 'companies':'company'}</p>
                </span>
              </div>
 
              </div>


         </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-5'>
           
           <div className="border p-3 rounded-sm border-gray-200 shadow-xs  ">
            <span className='flex p-2 bg-yellow-500 text-white w-fit rounded-full'>
              <TrendingUpIcon size={20}/>
              </span>
            <span>
              <h2 className='font-semibold uppercase text-[13px] tracking-wide text-gray-800'>active Loans</h2>
               <h2 className='text-[18px] font-semibold text-gray-900 my-2'>{data.stats?.activeLoans} </h2> 
            </span>
           </div>

         <div className="border p-3 rounded-sm border-gray-200 shadow-xs  ">
          <span className='flex p-2 bg-blue-500 text-white w-fit rounded-full'>
            <CircleCheck size={20}/>
            </span>

            <span>
              <h2 className='font-semibold uppercase text-[13px] tracking-wide text-gray-800'>Completed Loans</h2>
              <h2 className='text-[18px] font-semibold text-gray-900 my-2'>{data.stats.completed_loans}</h2>
            </span>

         </div>

        <div className="border p-3 rounded-sm border-gray-200 shadow-xs  ">
         <span className='flex p-2 bg-green-500 text-white w-fit rounded-full'><Banknote size={20}/></span>
         <span className='font-semibold uppercase text-[13px] tracking-wide text-gray-800'>Active loan amount</span>
         <h2 className='text-[18px] font-semibold text-gray-900 my-2 uppercase'>ugx {Number(data.stats.TotalactiveLoan_amount).toFixed(2)}</h2>

        </div>


         <div className="border p-3 rounded-sm border-gray-200 shadow-xs  ">
          <span className='flex p-2 bg-red-500 text-white w-fit rounded-full'>
            <Wallet size={20}/>
          </span>
             <span>
              <h2  className='font-semibold uppercase text-[13px] tracking-wide text-gray-800'>outstanding  balance</h2>
               <p className='text-[18px] font-semibold text-gray-900 my-2 uppercase'>ugx {Number(data.stats.outstandingactiveLoanBalance).toFixed(2)}</p>
             </span>
         </div>


         
          </div>
           <div className='pb-2 pt-2 px-2 border-b border-gray-200'> 
            <h2 className={`uppercase  font-extrabold text-2xl text-gray-900 text-center ${data.LoanHistory?.length>0 && ' md:text-left' }`}>Cross loans information</h2>
              
            </div>
          <div className='border overflow-auto border-gray-200 rounded-sm'> 
           
            {data.LoanHistory?.length>0 ? 
               <table className='w-full border-collapse'>
              <thead>
                <tr className='bg-gray-50'>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>No<sup>-</sup></th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>company name</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>branch name</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>client name </th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>Loan Id</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>Loan amount</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>balance</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>total repaid</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>guarantor</th>
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>guarantor contacts</th>
               <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold whitespace-nowrap  px-2 border-b border-gray-200 py-3'>status</th>
               
              <th className='text-[12px] tracking-wide  text-gray-800  uppercase font-bold  px-2 border-b border-gray-200 py-3'>view history</th>
              </tr>
              </thead>
              <tbody>
                {data.LoanHistory?.map((ln,idx)=>(
                <tr key={idx}>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{idx+1}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{ln.company_name}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{ln.branch}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{ln.clientName}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{ln.LoanId}</td>
                <td className='px-3 text-center text-[18px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800 font-semibold tracking-wide' >{ln.amount_given}</td>
                <td className='px-3 text-center text-[18px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-red-600 font-semibold' >{ln. loan_balance}</td>
                <td className='px-3 text-center text-[18px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-green-600 font-semibold' >{ln.TotalRepaidPerLoan}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{ln.guarantor}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >{ln.guarantor_contacts}</td>
                <td className='px-3 text-center text-[15px] py-4 whitespace-nowrap  capitalize border-b border-gray-200 text-gray-800' >
                  <span className={`${statusBadge(ln.Loanstatus.toLowerCase())} uppercase`}>{ln.Loanstatus}</span></td>
                <td className='px-3 text-center text-[14px] py-4 whitespace-nowrap  
                capitalize border-b border-gray-200 text-gray-800' >
                  <button  onClick={()=>ViewHistory(ln)} className='flex gap-1 items-center bg-blue-400
                   py-1.5 px-4 rounded-sm outline-none  hover:text-white
                   cursor-pointer decoration-gray-700'><Eye size={18}/> More</button></td>

                </tr>
                
                ))}
              </tbody>
            </table>
            :<div className='flex justify-center flex-col items-center p-8 space-y-2'>
                <span className='bg-blue-500 p-3 rounded-full text-white'>
                  <ReceiptText size={40}/>
                </span>
                <h2 className='text-[15px] tracking-wide text-gray-800 uppercase font-extrabold'>No loan records found !</h2>
                <h2 className='text-gray-800 italic'>This borrower has no loan records across the checked companies</h2>
              </div>}
          
          </div>


        </div>
 
         </div>

         {selectedLoan&&isViewscheduleHistoryOpen && 
           <div className='fixed inset-0  flex justify-center items-center z-80 bg-black/80 '>
               <div className='px-4 py-2 w-full max-w-4xl bg-white rounded-md
               '>
            <div className='flex justify-between items-center'>
              <div>
                <h2 className='font-semibold text-2xl text-gray-800'>{selectedLoan.clientName}</h2>
                <p className='text-[15px] text-gray-800 italic'>Borrower Loan payment history</p>
              </div>
              <button onClick={CloseModel} className='bg-gray-200 p-2  rounded-full text-gray-700 cursor-pointer'><X size={18}/></button>
            </div>

               <div className='border border-gray-200 p-3 overflow-auto pb-6'>
                {selectedLoan.schedules.length> 0 ? 
                  <table className='w-full border-collapse'>
                    <thead>
                      <tr>
                  <th className='text-[12px] uppercase font-bold text-gray-800 px-4 border-b border-gray-200 py-2'>No</th>
                  <th className='text-[12px] uppercase font-bold text-gray-800 px-4 border-b border-gray-200 py-2'>due date</th>
                  <th className='text-[12px] uppercase font-bold text-gray-800 px-4 border-b border-gray-200 py-2'>expected amount</th>
                  <th className='text-[12px] uppercase font-bold text-gray-800 px-4 border-b border-gray-200 py-2'>amount paid</th>
                  <th className='text-[12px] uppercase font-bold text-gray-800 px-4 border-b border-gray-200 py-2'>payment status</th>
                  <th className='text-[12px] uppercase font-bold text-gray-800 px-4 border-b border-gray-200 py-2'>status history</th>
                  </tr>
                  </thead>
                  <tbody>
                    {selectedLoan.schedules.map((sch,idx)=>(
                      <tr key={idx}>
                        <td className='px-2 text-center text-[15px] text-gray-800'>{idx+1}</td>
                        <td className='px-2 text-center text-[15px] text-gray-800'>{FormatDate(sch.dueDate)}</td>
                        <td className='px-2 text-center tracking-tight text-gray-800 font-semibold text-[18px]'>{sch.expected_amount}</td>
                        <td className='px-2 text-center tracking-tight text-gray-800 font-semibold text-[18px]'>{sch.paid_amount}</td>
                        <td className={`px-2 text-center text-[15px] ${historyBadge(sch.status.toLowerCase())}`}>
                          {sch.status?.toLowerCase()==='partial_paid' ? 'Partial Paid':sch.status}</td>
                        <td className={`px-2 text-center text-[15px] ${historyBadge(sch.statusHistory)}`}>{sch.statusHistory.toLowerCase()==='partial_paid' ? 'Partial Paid':sch.statusHistory}</td>
                      </tr>
                    ))}
                  </tbody>
                 </table>
                
                :
                 <div className='flex items-center justify-center p-4 flex-col '> 
                  <span className='p-2 bg-blue-500 rounded-full text-white'>
                   <ReceiptText size={40}/>
                  </span>
                  <h2 className='font-extrabold text-2xl text-gray-800'>{selectedLoan.LoanId}</h2>
                  <p className='text-[15px] text-gray-800'>There is no payment record found !</p>
                 </div> 

                }
               
               </div>
                
               </div>

           </div>
           
         }
         </div>
 
        
        </div>
  )
}

export default SearchResult