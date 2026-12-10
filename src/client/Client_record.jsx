



import { useState, useEffect, useRef } from 'react';
import { Download, Printer, FileSpreadsheet, FileText, ChevronDown, Database, Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import api from '../api'
const Credit_Record = ({clientId}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const  [stats,setstats]=useState([])
  const [CurrentLoanHistory,setCurrentLoanHistory]=useState([])
  const [IsLoanhistoryOpened,setIsLoanHistoryOpened]=useState(null);
   const [LoanScheduleHistory,setLoanscheduleHistory]=useState([])
   const [selectedLoanId,setselectedLoanId]=useState(null);


 const HandleFetchClientRecord= async ()=>{
  try{

    let res= await  api.get(`/client-records?clientId=${clientId}`);
    if(res?.data){
      setstats(res?.data?.stats); setCurrentLoanHistory(res?.data?.Loaninfo)

    }

  }


  catch(err){

  }
 }


 useEffect(()=>{
  HandleFetchClientRecord();

 },[clientId])




  




  let OpenLoanhistoryModel= (LoanId,loanSchedules)=>{
    setIsLoanHistoryOpened(true);
    setLoanscheduleHistory(loanSchedules);
    setselectedLoanId(LoanId);

  }

const CloseModel= ()=>{
  setIsLoanHistoryOpened(null);
}

const FormatDate= (date)=>{
 
  if(!date) return ;
  return date.split('T')[0].split('-').reverse().join('/');

}


const statusMaker= (status)=>{
  switch(status){

    case 'pending': return ;
    break;

    case 'paid': return 'text-blue-600'
    break;
    case 'advance': return 'text-green-600' 
    break;
    case 'partial_paid':return 'text-yellow-600' 
    break
    case 'overdue': return 'text-red-500'
   

  }
}



  const {t} = useTranslation();

  return (
    <div className="bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans print:bg-white print:py-0">
      <div className="max-w-5xl mx-auto space-y-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-sm  border border-gray-100 p-6 print:border-none print:shadow-none">
            <h2 className="text-xs font-semibold text-gray-700 uppercase tracking-wider
             mb-4">{t("clientInformation")}</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-800 block">{t("clientName")}</label>
                <span className="text-[15px]  text-gray-800 capitalize font-medium">{stats[0]?.client_name}</span>
              </div>
              <div>
                <label className="text-sm text-gray-800 block">Loan Taken</label>
                <span className="text-[14px] capitalize font-semibold text-gray-700">{stats[0]?.Loancount}</span>
              </div>
             
            </div>
          </div>

          <div className="bg-white rounded-sm border border-gray-100 p-6 print:border-none print:shadow-none">
            <h2 className="text-xs font-semibold text-gray-800 uppercase tracking-wider mb-4">{t("loanStructure")}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Active Loan Principal</span>
                <span className="text-lg font-semibold text-gray-900">UGX {Number(stats[0]?.ActiveLoanPrinciple).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center bg-orange-50 py-3 px-2 rounded-md
                print:bg-transparent print:p-0">
                <span className="text-sm text-orange-700 font-medium print:text-gray-700">{t("dailyInstallment")}</span>
                <span className="text-[18px] font-semibold text-orange-700
                 print:text-gray-900">UGX {stats[0]?.totalDailyInstallment}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-sm  border border-gray-100 p-6 print:border-none print:shadow-none">
            <div>
              <h2 className="text-xs font-semibold text-gray-800 uppercase tracking-wider
               opacity-80">{t("remainingBalance")}</h2>
              <p className="text-3xl font-bold mt-2 text-gray-900">UGX {Number(stats[0]?.totalRemainingActiveBalance).toFixed(2)}</p>
            </div>
           
          </div>
        </div>
        
        <div className='bg-white  p-2 rounded-xs border border-gray-200'>
          <div className='overflow-auto'>
            <table className='w-full'>

              <thead className='uppercase text-[12px] text-gray-700'>
                <tr>     
               <th className='border-b px-3 py-2 border-gray-200'>No</th>
                <th className='border-b px-3 py-2 border-gray-200'>Loan Id</th>
                <th className='border-b px-3 py-2 border-gray-200'>Loan amount</th>
                <th className='border-b px-3 py-2 border-gray-200'>balance</th>
                <th className='border-b px-3 py-2 border-gray-200'>total Repay</th>
                <th className='border-b px-3 py-2 border-gray-200'>guarantor</th>
                <th className='border-b px-3 py-2 border-gray-200'>guarantor contacts</th>
                <th className='border-b px-3 py-2 border-gray-200'>view history</th>
                </tr>

              </thead>
              <tbody>
                {CurrentLoanHistory?.map((loan,idx)=>(
                  <tr>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[15px] text-center text-gray-800`}>{idx+1}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[15px] text-center text-gray-800`}>{loan.LoanId}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[18px] text-center  text-gray-800
                     font-semibold `}>
                      {Number(loan.LoanAmount).toFixed(2)}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[18px] 
                    text-center text-red-500 font-semibold   `}>{Number(loan.balance).toFixed(2)}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} 
                    px-3 text-[18px] text-center font-semibold  text-gray-800`}>{Number(loan.totalPay).toFixed(2)}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[15px] text-center text-gray-800 capitalize`}>{loan.guarantor}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[15px] text-center text-gray-800 `}>{loan.guarantor_contacts}</td>
                    <td className={`${CurrentLoanHistory.length >1 ? 'border-b border-gray-100':''} px-3 text-[15px] text-center text-gray-800`}>
                      <button
                      onClick= {()=>OpenLoanhistoryModel( loan.LoanId,loan.schedules)}
                      className='flex gap-1 items-center text-[15px] bg-blue-500 w-full p-1 justify-center rounded-xs 
                      text-white cursor-pointer hover:text-gray-700 m-2'><Eye size={18}/>View </button>
                    </td>

                  </tr>
                ))}
                
              </tbody>


          </table>
          </div>
        
          
        </div>
     

      

      </div>
         {IsLoanhistoryOpened && LoanScheduleHistory ? 
        <div className='fixed inset-0 bg-white z-50 overflow-auto'>
           <div className=" rounded-md  overflow-hidden ">
               <div className="w-full border-b
                border-gray-100 my-3  top-0 pb-2 px-4">
              <div>
                <h3 className="text-md font-bold text-gray-800 uppercase">{t("paymentCollectionHistory")}</h3>
                 <span className='text-[20px] font-semibold text-gray-700'>
                  {selectedLoanId}</span>
              </div>
              
         
            </div>

       

          <div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-800 uppercase tracking-wider print:bg-transparent">
                  <th className="px-6 py-3.5 whitespace-nowrap">No</th>
                  <th className="px-6 py-3.5 whitespace-nowrap">Due Date</th>
                  <th className="px-6 py-3.5 whitespace-nowrap">Expected amount</th>
                  <th className="px-6 py-3.5 whitespace-nowrap">amount paid</th>
                  <th className="px-6 py-3.5 whitespace-nowrap">payment status</th>
                  <th> status History</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-600">
                {LoanScheduleHistory?.map((sch, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/80 transition-colors print:hover:bg-transparent">
                    <td className="px-6 py-2  text-gray-800">{idx+1}</td>
                    <td className="px-6 py-2  whitespace-nowrap ">
                        {FormatDate(sch?.due_date)}
                    </td>
                    <td className="px-6 py-2 text-[16px] font-semibold text-gray-800 whitespace-nowrap">
                       {sch?.expected_amount}
                    </td>
                    <td className="px-6 py-2 text-[16px] font-medium  text-gray-800 ">
                         {sch?.paid_amount}
                    </td>
                    <td className={`px-6 py-2 capitalize ${statusMaker(sch?.status)}`}>{sch?.status?.toLowerCase()==='partial_paid' ? 'Partial paid':sch?.status}</td>
                    <td className={`px-6 py-2 capitalize ${statusMaker(sch?.statusHistory)}`}>{sch?.statusHistory==='partial_paid' ? 'Partial paid':sch?.statusHistory}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className='flex justify-end m-4'>
              <button onClick={CloseModel} className='bg-red-500 py-1.5 px-3  capitalize
               text-white cursor-pointer
               font-semibold text-[14px] rounded-xs'>
          close window
        </button>

        </div>
    
        </div>
        :''
        
        }
    </div>
  );
};

export default Credit_Record;