import { ChevronLeft, ChevronRight, Divide, Download, Printer, Search, X } from "lucide-react";
 import api from '../api'
import { useEffect, useState } from "react";

const   ViewAssignedClient= ({selectedFieldOfficer,Onclose})=>{

  const [CUrrentAssignedWithActiveLoan,setClientAssignedWithActiveLoan]= useState([]);
  const [searchTerms,setsearchTerms]= useState('');
  const [debounceSearch,setdebounceSearch]=useState(null)
const [currentPage,setCurrentPage]=useState(1);
const clientPerPage=15;

const [totalPages,settotalPages]=useState(0);
const [totalRecord,settotalRecord]=useState(null);



  const FetchAssignedClientToFieldOfficer= async()=>{
   
    try{
  
      const res= await api.get(`/Get-current-assigned-client-to-officer/${selectedFieldOfficer.officer_id}/?page=${currentPage}&&limit=${clientPerPage}&&search=${encodeURIComponent(debounceSearch)}`)
      if(res?.data){
        setClientAssignedWithActiveLoan(res.data.response);
        settotalPages(res.data.totalPages);
        settotalRecord(res.data.totalRecord);
      }
    }

    catch(err){


    }

  }

   useEffect(()=>{
   const timer= setTimeout(() => {
      setdebounceSearch(searchTerms);
   }, 1000);

    return ()=>clearTimeout(timer);
  },[searchTerms])



  useEffect(()=>{
 FetchAssignedClientToFieldOfficer();
  },[currentPage,debounceSearch])

 
 
  const formatDate= (date)=>{
  if(!date) return 
  return date.split('T')[0].split('-').reverse().join('/');

  }


return (
         <div className="bg-white px-3">
         
            <div className="flex flex-col sm:flex-row  pb-2 pt-1  justify-between border-gray-200">
              <div>
              <h2 className="text-[15px] font-semibold text-gray-800 capitalize">Current assigned borrowers list : {totalRecord}</h2>
              </div>
              <div className="flex items-center gap-2">
               <span className="text-gray-700 hover:text-blue-500 cursor-pointer"> <Download size={18}/></span>
               <span className="text-gray-700 hover:text-blue-500 cursor-pointer"> <Printer size={18}/></span>
              </div>
            </div>
            <div className="w-full px-2 py-1.5 relative mb-3">
                 <span className="absolute top-4 px-2">
                  <Search size={18}/>
                 </span>
                <input type="text"
                onChange={(e)=>setsearchTerms(e.target.value)}
                placeholder="Search By Borrower Names"
                className="
                border p-1.5 w-full max-w-4xl pl-8 rounded-sm text-gray-800 text-[15px]
                border-gray-300  outline-none focus:ring-2 focus:ring-blue-500
                "></input>    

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
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">due date</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">payment frequency</th>
                
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">closing Date</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">guarantor</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">guarantor contact</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">guarantor address</th>
                <th className="text-[12px] uppercase font-semibold px-4 whitespace-nowrap py-2 text-gray-800 border-b border-gray-200  ">Manage</th>
              </tr>
            </thead>
            <tbody>
             {CUrrentAssignedWithActiveLoan.map((cl,idx)=>(
              <tr>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{idx+1}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.client_name}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{cl.phone}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.client_address}</td>
                <td className="text-[18px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap font-semibold">{Number(cl.amount_given).toFixed(2)}</td>
                <td className="text-[18px] text-red-500 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap font-semibold">{Number(cl.Balance).toFixed(2)}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{cl.Due_date}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.pay_frequency}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{formatDate(cl.loan_closingDate)}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap ">{cl.guarantor_name}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">{cl.guarantor_contacts}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200 capitalize text-center whitespace-nowrap">{cl.guarantor_address}</td>
                <td className="text-[15px] text-gray-800 py-3 px-1.5 border-b border-gray-200  text-center whitespace-nowrap">
                  <button className="bg-red-50 py-1 border border-red-500 rounded-sm px-1.5 text-red-600" >Remove</button>
                </td>

              </tr>
             ))}
            </tbody>
           </table>
          </div>
         </div>


)

}

export default ViewAssignedClient