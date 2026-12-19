import { useEffect, useState } from "react"
import api from "../api";
import AssignClientToOfficerModel from "../client/AssignClientToOfficerModel";
import ViewAssignedLoanListToOfficer from "../client/ViewAssignedLoanListToOfficer";

import { ChevronLeft,ChevronRight,X,Eye, UserCog } from "lucide-react";
import SkeletonCellLoader from "../pages/SkeletonCellLoader";

const  Branch_Field_OfficerList =() =>{

    const [FieldOfficers,setFieldOfficers ]=useState([ ]);

    const [isViewAssignedLoanListModelOpen,setAssignedLoanListModelOpen]=useState(null);
    const [isAssignModelOpen,setAssignModelOpen]=useState(null);
    const [selectedFieldOfficer,setSelectedFieldOfficer]=useState(null);

    const [Loading,setLoading]=useState(null);

      const [currentPage,setCurrentPage]=useState(1);
      const officerPerpage=6;
      const totalpages= Math.ceil(FieldOfficers.length/officerPerpage);
      
      const startIndex=(currentPage-1)*officerPerpage;
      const EndIndex= startIndex+officerPerpage;
      const PaginatedData= FieldOfficers.slice(startIndex,EndIndex);

      const statusBadge= (status)=>{
        switch(status){
            case 'suspended': return'bg-red-50 border border-red-500 px-2 rounded-sm py-1.5 text-red-500'
            break;
            case 'active': return 'bg-blue-50 border-blue-500 border px-6 rounded-sm py-1.5 text-blue-500'
            break
            default: return
        }
      }






      const HandleNext= ()=>{
        if(currentPage<totalpages){
            setCurrentPage(currentPage+1);
        }
      }
 

      const HandlePrevious= ()=>{
        if(currentPage>1) {
            setCurrentPage(currentPage-1);
        }
      }


      const OpenAssignModel= (e,officer)=>{
        e.preventDefault();
        setAssignModelOpen(true);
        setSelectedFieldOfficer(officer);

      }

     const CloseAssignModel= ()=>{
      setAssignModelOpen(false);
     }

     const OpenviewAssignedLoanListModel= (e,officer)=>{
      e.preventDefault();
      setAssignedLoanListModelOpen(true);
      setSelectedFieldOfficer(officer);

     }


     const closeViewAssignedModel=()=>{
      setAssignedLoanListModelOpen(false);
     }



     const FetchCurrentBranchFieldOfficer= async()=>{
      setLoading(true);
      try{
       
        const res= await api.get('/Get-field-officers');
        if(res?.data){
          setFieldOfficers(res?.data);
        }
      }


      catch(err){

      } finally{
        setLoading(false);
      }


     }

   useEffect(()=>{
  FetchCurrentBranchFieldOfficer();
   },[])



   return (
   <div className="bg-gray-50  min-h-screen">
   <div className="bg-gray-100 border-b border-gray-200 pb-4 px-2 top-0 sticky z-50">
    <div className="flex  items-center gap-2"> 
      <span className="bg-blue-400 p-3 rounded-full text-white">
        <UserCog size={35}/>
      </span>
      <span>
               <h2 className="text-2xl font-black text-gray-800  uppercase">Field Officers</h2>
     <h2 className="text-gray-800 italic">Here you can manage  field officer client list assign and Remove client on specific  officer </h2>
      </span>
    </div>

   </div>

   <div className="overflow-auto p-3 border rounded-xs border-gray-200 m-3 bg-white">
    <table className="w-full">
        <thead>
            <tr>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200">No<sup>-</sup></th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200">officer name</th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200">contact</th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200">field</th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200">status</th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200" colSpan={2}>Manage</th>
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
              </tr>
            )):PaginatedData.map((officer,idx)=>(
                <tr key={idx}> 
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{startIndex+idx+1}</td>
                    <td className="px-4 text-center py-3  text-[15px] text-gray-800 capitalize whitespace-nowrap">{officer.field_officer_name}</td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{officer.contact}</td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{officer.field_location}</td>
                    <td className={`px-4 text-center py-3  text-[15px]
                       text-gray-800 capitalize  whitespace-nowrap`}>
                        <span className={statusBadge(officer?.status)}>
                            {officer.status}</span></td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 
                        capitalize flex gap-2 items-center justify-center whitespace-nowrap`}>
                      
                       <button 
                        className="border px-3 py-1.5 rounded-sm border-green-600
                         bg-green-100 text-green-600  hover:bg-green-50 hover:text-green-600
                          cursor-pointer  outline-none capitalize flex gap-1 items-center justify-center ">
                            <Eye size={18}/> Borrower  List
                          </button>
                        
                       
                        <button 
                         onClick={(e)=>OpenviewAssignedLoanListModel(e,officer)}
                        className="border px-3 py-1.5 rounded-sm border-blue-400 bg-blue-100 text-blue-600
                          cursor-pointer hover:bg-blue-50 outline-none capitalize ">Assigned Loans</button>
                        
                        <button 
                         onClick={(e)=>OpenAssignModel(e,officer)}
                        className="border px-3 py-1.5 rounded-sm
                         border-gray-400 bg-gray-200  cursor-pointer hover:bg-gray-100 
                         outline-none capitalize ">assign New</button>
                    </td>

                </tr>
            ))}
         </tbody>
    </table>


   </div>

       <div className={`px-3 flex justify-between items-center`}>
       {Loading ? 
        <div className="px-5 rounded-sm animate-pulse py-4 bg-gray-200"></div>
       :
        <button 
       disabled={currentPage===1}
       onClick={HandlePrevious}
      className="bg-gray-200 p-1.5 rounded-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer">
        <ChevronLeft size={20}/>
      </button>
       }
       {Loading ? 
       <div className="px-5 rounded-sm animate-pulse py-4 bg-gray-200"></div>
       :
          <button
       disabled={currentPage===totalpages}
       onClick={HandleNext}
      className="bg-gray-200 p-1.5 rounded-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer">
        <ChevronRight size={20}/>
      </button>
       }
    
    </div>


    {isAssignModelOpen && 
    <div className="fixed inset-0 bg-black/50 z-60 flex justify-center">
      
      <AssignClientToOfficerModel selectedFieldOfficer={selectedFieldOfficer} Onclose={CloseAssignModel}/>
      </div>
      
      }

      {isViewAssignedLoanListModelOpen&& 
      <div className="fixed inset-0 flex flex-col z-60 bg-black/50 px-8 pt-8">
           <div className="flex justify-between bg-gray-200 border-b border-gray-300 py-3 px-2 
          items-center rounded-t-sm">
            <span>
              <h2 className="text-xl font-extrabold uppercase text-gray-800 ">{selectedFieldOfficer.field_officer_name}</h2>
            </span>
            <span>
              <button className="
              text-gray-700 cursor-pointer" onClick={closeViewAssignedModel}><X size={20}/></button>
            </span>
            
          </div>
        <div className="bg-white overflow-auto">
         <ViewAssignedLoanListToOfficer selectedFieldOfficer={selectedFieldOfficer}/>
       
       </div>
        </div>
        
        }

   </div>

   )


}


export default Branch_Field_OfficerList