import { ChevronLeft, ChevronRight, Download, Printer, Search, X } from "lucide-react";
import { useState } from "react"

const  Branch_Field_OfficerList =() =>{

    const [FieldOfficers,setFieldOfficers ]=useState([ ]);

    const [isViewAssignedModelOpen,setAssignedModelOpen]=useState(null);
    const [isAssignModelOpen,setAssignModelOpen]=useState(null);
    const [selectedFieldOfficer,setSelectedFieldOfficer]=useState(null);

      const [data,setData]=useState([
        {officer_id:23456,names:'John Doe',phone:'6788 000 000',branch:'Rubavu live stock Hub',field_location:'Kampala' ,status:'active',assignedClient:60},
        {officer_id:54656,names:'Alice Smith',phone:'6789 000 000',branch:'Gungu',field_location:'Hoima' ,status:'suspended',assignedClient:30},
        {officer_id:23424,names:'cyusa Eddy',phone:'678453566467',branch:'kigali tech',field_location:'Mubende' ,status:'active',assignedClient:45},
        {officer_id:90545,names:'steven lorence',phone:'678596564754',branch:'Alpha tech01',field_location:'Ankole' ,status:'active',assignedClient:54},
      ])

    const clientData= [
      {clientId:243554,names:'cyusa david',contact:'67899534656',location:'kampala'},
      {clientId:367845,names:'mugisha done',contact:'6785886756',location:'Hoima'},
      {clientId:456456,names:'mugabo edison',contact:'678854343',location:'mubende'} ,
      {ClientId:678475,names:'mugisha valantin',contact:'67679485',location:'hoima'} 
    ]



      
      const [currentPage,setCurrentPage]=useState(1);
      const officerPerpage=8;
      const totalpages= Math.ceil(data.length/officerPerpage);
      
      const startIndex=(currentPage-1)*officerPerpage;
      const EndIndex= startIndex+officerPerpage;
      const PaginatedData= data.slice(startIndex,EndIndex);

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
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200"> assigned borrowers</th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200">status</th>
                <th className="px-4 text-[13px] font-semibold uppercase text-gray-800 border-b py-3 border-gray-200" colSpan={2}>borrowers</th>
            </tr>
        </thead>
         <tbody>
            {PaginatedData.map((officer,idx)=>(
                <tr key={idx}> 
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{startIndex+idx+1}</td>
                    <td className="px-4 text-center py-3  text-[15px] text-gray-800 capitalize whitespace-nowrap">{officer.names}</td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{officer.phone}</td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{officer.field_location}</td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>{officer.assignedClient}</td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 capitalize  whitespace-nowrap`}>
                        <span className={statusBadge(officer?.status)}>
                            {officer.status}</span></td>
                    <td className={`px-4 text-center py-3  text-[15px] text-gray-800 
                        capitalize flex gap-2 items-center whitespace-nowrap`}>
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
      <div className="bg-white w-full max-w-3xl m-5 rounded-sm h-fit" >
        <div className="bg-gray-200 rounded-t-sm p-2">
             <div className="flex  justify-between  items-center">
          <span className="pb-3">
          <h2 className="text-2xl font-bold text-gray-800 capitalize">{selectedFieldOfficer?.names}</h2>
          <p className="text-[15px] text-gray-800  ">{`Assign borrowers to officer ${selectedFieldOfficer.names}`} </p>
          </span>
          <span>
            <button className="px-3 cursor-pointer  text-gray-800" onClick={CloseAssignModel}><X size={20}/></button>
          </span>
         </div>
         <div className="relative">
          <span className="absolute top-3 pl-2">
            <Search size={18}/>
          </span>
          <input type="text"
          placeholder="search"
          className="border w-full max-w-sm py-2 border-blue-400 rounded-sm text-gray-800 
          text-[15px] focus:ring-2 focus:ring-blue-500 bg-gray-50 outline-0 pl-7 "/>
         </div>

         </div>

         <div className="py-3 overflow-auto">
          <table className="w-full">
            <thead>
            <tr>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">No</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">client name</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">phone</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">location</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">pick</th>
            </tr>

            </thead>

            <tbody>
              {clientData.map((client,idx)=>(
                <tr>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4">{idx+1}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4">{client.names}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4">{client.contact}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4">{client.location}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4">
                    <input type="checkbox"/>
                  </td>
                </tr>
              ))}
            </tbody>
            
          </table>
          <div>
           <div className="flex justify-end  mt-4 mx-2">
            <button className="bg-blue-500 px-3 py-1.5 rounded-sm border-none outline-0 capitalize text-white
            hover:bg-blue-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-45">assign selected</button>
             
           </div>
            </div>
         </div>
           
      <div className="flex justify-between px-3 py-2">
        <button className="text-gray-700 bg-gray-100 p-1.5 rounded-sm cursor-pointer border border-gray-300  hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-45">
          <ChevronLeft/>
        </button>
        <button className="text-gray-700 bg-gray-100 p-1.5 rounded-sm cursor-pointer border border-gray-300  hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-45">
          <ChevronRight/>
        </button>
      </div>
      </div>

      
      </div>
      
      }

      {isViewAssignedModelOpen&& 
      <div className="fixed inset-0 flex z-60 justify-center bg-black/50 p-6 min-h-screen">
         <div className="bg-white w-full max-w-7xl rounded-sm">
          <div className="flex justify-between bg-gray-200 border-b border-gray-300 py-3 px-2 
          items-center rounded-t-sm">
            <span>
              <h2 className="text-xl font-extrabold uppercase text-gray-800 ">{selectedFieldOfficer.names}</h2>
            </span>
            <span>
              <button className="
              text-gray-700 cursor-pointer" onClick={closeViewAssignedModel}><X size={20}/></button>
            </span>
          </div>
          <div>

            <div className="flex flex-col sm:flex-row px-2 border-b pb-2 pt-1  justify-between border-gray-200">
              <span>
              <h2 className="text-[15px] font-semibold text-gray-800 capitalize">Current assigned borrowers list</h2>
              </span>
              <div className="flex items-center gap-2">
               <span className="text-gray-700 hover:text-blue-500 cursor-pointer"> <Download size={18}/></span>
               <span className="text-gray-700 hover:text-blue-500 cursor-pointer"> <Printer size={18}/></span>
              </div>
            </div>
          
          <div className="border px-3  rounded-sm border-gray-200 overflow-auto">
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
             {Array.from({length:8}).map((cl,idx)=>(
              <tr>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200  text-center whitespace-nowrap">{idx+1}</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200 capitalize text-center whitespace-nowrap">nkaka rogers</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200  text-center whitespace-nowrap">678937345488</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200 capitalize text-center whitespace-nowrap">Rwamagana</td>
                <td className="text-[18px] text-gray-800 py-3 border-b border-gray-200  text-center whitespace-nowrap font-semibold">100000.00</td>
                <td className="text-[18px] text-red-500 py-3 border-b border-gray-200 capitalize text-center whitespace-nowrap font-semibold">70000.00</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200  text-center">12/10/2026</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200 capitalize text-center whitespace-nowrap">Monthly</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200  text-center whitespace-nowrap">01/01/2026</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200 capitalize text-center whitespace-nowrap">cyusa Dan</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200  text-center whitespace-nowrap">678990474847</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200 capitalize text-center whitespace-nowrap">Nyagatare</td>
                <td className="text-[15px] text-gray-800 py-3 border-b border-gray-200  text-center whitespace-nowrap">
                  <button className="bg-red-50 py-1 border border-red-500 rounded-sm px-1.5 text-red-600" >Remove</button>
                </td>

              </tr>
             ))}
            </tbody>
           </table>
          </div>

         </div>
         </div>
        </div>}

   </div>

   )


}


export default Branch_Field_OfficerList