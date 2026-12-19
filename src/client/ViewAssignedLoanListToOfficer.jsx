import { ChevronLeft, ChevronRight, Divide, Download, Printer, Search, X } from "lucide-react";
 import api from '../api'
import { useEffect, useState } from "react";
import DownLoadAssignedOfficerTrackingLoan from "./DownLoadAssignedOfficerTrackingLoan";
import SkeletonCellLoader from "../pages/SkeletonCellLoader";

const   ViewAssignedLoanListToOfficer= ({selectedFieldOfficer,Onclose})=>{
  const [CurrentAssignedWithActiveLoan,setClientAssignedWithActiveLoan]= useState([]);
  const [OpenDownLoadPdfModel,setOpenDownloadPdfModel]= useState(null)
const [currentPage,setCurrentPage]=useState(1);
const LoanPerPage=15;

const [totalPages,settotalPages]=useState(0);
const [totalRecord,settotalRecord]=useState(null);
const [Loading,setLoading]=useState(null);


const HandleNext= ()=>{
  if(currentPage<totalPages) setCurrentPage(currentPage+1)
}

const HandlePrevious= ()=>{
  if(currentPage>1) setCurrentPage(currentPage-1)
}

  const FetchAssignedClientToFieldOfficer= async()=>{
    setLoading(true)
    try{
  
      const res= await api.get(`/Get-current-assigned-loans-to-officer/${selectedFieldOfficer.officer_id}/?page=${currentPage}&&limit=${LoanPerPage}`);
      if(res?.data){
        setClientAssignedWithActiveLoan(res.data.response);
        settotalPages(res.data.totalPages);
        settotalRecord(res.data.totalRecord);
      }
    }

    catch(err){


    } finally{
      setLoading(false);
    }

  }

 



  useEffect(()=>{
 FetchAssignedClientToFieldOfficer();
  },[currentPage])

 
 
  const formatDate= (date)=>{
  if(!date) return 
  return date.split('T')[0].split('-').reverse().join('/');

  }



  const OpenDownLoadPdf= ()=>{
   setOpenDownloadPdfModel(true);
  }


  const CloseDownloadPdf=()=>{
    setOpenDownloadPdfModel(null);
  }



  


return (
         <div className="bg-white px-3 w-7xl">
              <div className="flex flex-col sm:flex-row  pb-2 pt-1  justify-between border-gray-200">
              <div>
                {Loading ?
                <div className="py-2 px-2 w-100 bg-gray-200 my-1 rounded-xs animate-pulse"></div>
                :
                    <h2 className="text-[15px] font-semibold text-gray-800 capitalize">
                Current assigned tracking Loan list : {totalRecord}</h2>
                }
          
              </div>
              <div className="flex items-center gap-2">
               <span 
               onClick={OpenDownLoadPdf}
               className="text-gray-700 hover:text-blue-500 bg-blue-100 p-1 rounded-sm
                cursor-pointer"> <Download size={18}/></span>
              </div>
            </div>
           

         <div className="border px-3  rounded-xs border-gray-200 overflow-auto mb-3">
           <table>
            <thead> 
              <tr>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">No <sup>-</sup></th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">client name</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">contact</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">location</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">Loan amount</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">balance</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">Daily Payment</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">due date</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">payment frequency</th>
                
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">closing Date</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">guarantor</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">guarantor contact</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">guarantor address</th>
              </tr>
            </thead>
            <tbody>
             {Loading ? Array.from({length:5}).map((idx)=>(
              <tr key={idx}>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                <td className="py-2 px-4"><SkeletonCellLoader/></td>

              </tr>
             )):CurrentAssignedWithActiveLoan?.map((cl,idx)=>(
              <tr>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{idx+1}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.client_name}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{cl.phone}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.client_address}</td>
                <td className="text-[16px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap font-semibold">{Number(cl.amount_given).toFixed(2)}</td>
                <td className="text-[16px] text-red-500 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap font-semibold">{Number(cl.Balance).toFixed(2)}</td>
                <td className="text-[16px] text-green-500 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap font-semibold">{Number(cl.DailyInstallment).toFixed(2)}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{cl.Due_date}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.pay_frequency}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{formatDate(cl.loan_closingDate)}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap ">{cl.guarantor_name}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{cl.guarantor_contacts}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.guarantor_address}</td>
               

              </tr>
             ))}
            </tbody>
           </table>
          </div>
          <div className="flex justify-between py-2">
            {Loading ?  <div className="py-3 px-4 rounded-xs bg-gray-200 w-50 mb-2 animate-pulse"></div>:
            

             <div className="flex  gap-2 text-[15px] capitalize text-gray-800 italic">
              <p>showing: {(currentPage-1)*LoanPerPage+1}</p>
              <p>to: {Math.min(currentPage*LoanPerPage,totalRecord)}</p>
               <p>of: {totalRecord} Loan{`${totalRecord>1 ?`s`:''}`}  </p>
            </div>
            }

            {Loading ? <div className="py-3 px-4 rounded-xs bg-gray-200 w-50 mb-2 animate-pulse"></div> :
            
              <div className="space-x-3">
              <button 
              onClick={HandlePrevious}
              disabled={currentPage===1}
              className="bg-gray-100 p-2 rounded-sm text-gray-700 cursor-pointer  border-gray-200 
            disabled:cursor-not-allowed disabled:opacity-70">
              <ChevronLeft/>
            </button>
            <button
             onClick={HandleNext}
             disabled={currentPage===totalPages}
            className="bg-gray-100 p-2 rounded-sm text-gray-700 cursor-pointer  border-gray-200 
            disabled:cursor-not-allowed disabled:opacity-70">
              <ChevronRight/>
            </button>
            </div>
            }
           
          
           
          </div>

          {OpenDownLoadPdfModel &&
           <div className="fixed inset-0 z-60 bg-black/30 flex min-h-screen p-6 
           justify-center  ">
            <DownLoadAssignedOfficerTrackingLoan selectedOfficer={selectedFieldOfficer} Onclose={CloseDownloadPdf}/>
           </div>
          }
         </div>


)

}

export default ViewAssignedLoanListToOfficer