import { useEffect, useState } from "react"
import api from "../api";
import AssignClientToOfficerModel from "../client/AssignClientToOfficerModel";
import ViewAssignedClient from "../client/ViewAssignedClient";

import { ChevronLeft,ChevronRight,X } from "lucide-react";

const  Branch_Field_OfficerList =() =>{

    const [FieldOfficers,setFieldOfficers ]=useState([ ]);

    const [isViewAssignedModelOpen,setAssignedModelOpen]=useState(null);
    const [isAssignModelOpen,setAssignModelOpen]=useState(null);
    const [selectedFieldOfficer,setSelectedFieldOfficer]=useState(null);

      const [currentPage,setCurrentPage]=useState(1);
      const officerPerpage=2;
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

     const OpenviewAssignedModel= (e,officer)=>{
      e.preventDefault();
      setAssignedModelOpen(true);
      setSelectedFieldOfficer(officer);

     }


     const closeViewAssignedModel=()=>{
      setAssignedModelOpen(false);
     }



     const FetchCurrentBranchFieldOfficer= async()=>{
      try{
       
        const res= await api.get('/Get-field-officers');
        if(res?.data){
          setFieldOfficers(res?.data);
        }
      }


      catch(err){

      }


     }

   useEffect(()=>{
  FetchCurrentBranchFieldOfficer();
   },[])

console.log(selectedFieldOfficer);


   return (
   <div className="bg-gray-50  min-h-screen">
   <div className="bg-gray-100 border-b border-gray-200 pb-4 px-2 top-0 sticky z-50">
     <h2 className="text-2xl font-black text-gray-800  uppercase">Field Officers</h2>
     <h2 className="text-gray-800 italic">Here you can manage  field officer client list assign and Remove client on specific  officer </h2>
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
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200" colSpan={2}>borrowers</th>
            </tr>
        </thead>
         <tbody>
            {PaginatedData.map((officer,idx)=>(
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
                         onClick={(e)=>OpenviewAssignedModel(e,officer)}
                        className="border px-3 py-1.5 rounded-sm border-blue-400 bg-blue-500 text-white
                          cursor-pointer hover:bg-blue-600 outline-none capitalize ">assigned</button>
                        <button 
                         onClick={(e)=>OpenAssignModel(e,officer)}
                        className="border px-3 py-1.5 rounded-sm
                         border-gray-400 bg-gray-200  cursor-pointer hover:bg-gray-100 
                         outline-none capitalize ">assign</button>
                    </td>

                </tr>
            ))}
         </tbody>
    </table>


   </div>

       <div className={`p-3 flex justify-between items-center`}>
      <button 
       disabled={currentPage===1}
       onClick={HandlePrevious}
      className="bg-gray-200 p-1.5 rounded-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer">
        <ChevronLeft/>
      </button>
      <button
       disabled={currentPage===totalpages}
       onClick={HandleNext}
      className="bg-gray-200 p-1.5 rounded-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer">
        <ChevronRight/>
      </button>
    </div>


    {isAssignModelOpen && 
    <div className="fixed inset-0 bg-black/50 z-60 flex justify-center">
      <AssignClientToOfficerModel selectedFieldOfficer={selectedFieldOfficer} Onclose={CloseAssignModel}/>
      </div>
      
      }

      {isViewAssignedModelOpen&& 
      <div className="fixed inset-0 flex flex-col z-60 justify-center bg-black/60 px-8">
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
         <ViewAssignedClient selectedFieldOfficer={selectedFieldOfficer}/>
       
       </div>
        </div>
        
        }

   </div>

   )


}


export default Branch_Field_OfficerList