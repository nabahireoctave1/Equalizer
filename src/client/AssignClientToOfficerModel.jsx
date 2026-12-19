import { ChevronLeft, ChevronRight,LoaderCircle,Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api";
import SkeletonCellLoader from "../pages/SkeletonCellLoader";

const  AssignClientToOfficerModel= ({selectedFieldOfficer,Onclose})=>{
  
  const [SelectedClient,setSelectedClient]= useState([]);
  const [CurrentClient,setcurrentClient]= useState([])
   const   [searchTerm,setSearchTerm]= useState('')
   const [debouncesearch,setDebouncesearch]=useState(null);
   const [loading,setLoading]=useState({
    fetchLoading:null,
    AssignLoading:null
   });


   const clientPerPage=15;
   const [CurrentPage,setCurrentPage]=useState(1);
   const [TotalPages,settotalPages]=useState(null);
   const [totalrecord,settotalRecord]= useState(null);

  
   const HandleNext=()=>{
    if(CurrentPage < TotalPages ? TotalPages: 0) setCurrentPage(CurrentPage+1); 
   }


   const HandlePrevious= ()=>{
    if(CurrentPage > 1) setCurrentPage(CurrentPage-1);
   }


   useEffect(()=>{
    
    const timer= setTimeout(() => {
       setDebouncesearch(searchTerm);
    }, 1000);

    return ()=>clearTimeout(timer);

   },[searchTerm])


  const FetchCurrentBranchClientWithActiveLoans= async()=>{
    setLoading((prev)=>({...prev,fetchLoading:true}));

    try{
      const res= await api.get(`/assign/client-list?page=${CurrentPage}&&limit=${clientPerPage}&&search=${encodeURIComponent(debouncesearch)}`)
      if(res?.data){
        setcurrentClient(res.data.response);
        settotalPages(res.data.totalPages);
        settotalRecord(res.data.totalRecord)
      }
    
    }

    catch(err){

    } finally{
      setLoading((prev)=>({...prev,fetchLoading:null}));
    }
  }




  useEffect(()=>{
   FetchCurrentBranchClientWithActiveLoans();
  },[CurrentPage,debouncesearch]);
      
  

  const HandleSelected= (clientId)=>{
    setSelectedClient((prev)=>{
      if(prev.includes(clientId)){
        return prev.filter((item)=>item!==clientId)
      }

      return [...prev,clientId]
    });
  }



  const HandleAssignClient= async()=>{
    setLoading((prev)=>({...prev,AssignLoading:true}))
    try{
   
    const res= await  api.post('/assign-client',{
      fiedOfficerID:selectedFieldOfficer?.officer_id,
      clientIDs:SelectedClient
    })


    }

    catch(err){

    } finally{
      setLoading((prev)=>({...prev,AssignLoading:null}));
    }


  }

  const statusMaker=(status)=>{
     switch(status){
     case'assigned': return 'px-3 border  border-blue-500 bg-blue-50 rounded-sm text-blue-500'
      break
     case 'not assigned': return 'px-2 border  border-green-500 bg-green-100 rounded-sm text-green-500' 
      break
      default:return null
     }
  }

  return(
      <div className="bg-white w-full max-w-5xl m-5 rounded-sm  h-fit" >
        <div className="bg-gray-200 rounded-t-sm p-2">
             <div className="flex  justify-between  items-center">
          <span className="pb-2">
          <h2 className="text-2xl font-bold text-gray-800 capitalize">{selectedFieldOfficer?.field_officer_name}</h2>
          <p className="text-[15px] text-gray-800  ">{`Assign borrowers to officer ${selectedFieldOfficer.field_officer_name}`} </p>
          </span>
          <span>
            <button className="px-3 cursor-pointer  text-gray-800" onClick={Onclose}><X size={20}/></button>
          </span>
         </div>
         <div className="relative">
          <span className="absolute top-3 pl-2">
            <Search size={18}/>
          </span>
          <input type="text"
          onChange={(e)=>{setSearchTerm(e.target.value)}}
          disabled={loading.fetchLoading}
          placeholder="Search By Location, Borrower names"
          className="border w-full max-w-sm py-2 border-blue-400 rounded-sm text-gray-800 
          text-[15px] focus:ring-2 focus:ring-blue-500 bg-gray-50 outline-0 pl-7 
          disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-55 "/>
         </div>

         </div>

         <div className="py-3 overflow-auto">
          <table className="w-full">
            <thead>
            <tr>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">No</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">client name</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">Loan Amount</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">Balance</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">Total Repay</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">phone</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">location</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">status</th>
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">Assigned to</th>

            
            <th className="text-[13px] uppercase font-semibold text-gray-800 whitespace-nowrap py-2 border-b border-gray-200">pick</th>
            </tr>

            </thead>

            <tbody>
              {loading.fetchLoading ? Array.from({length:5}).map((idx)=>(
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
                   

                </tr>
              )):CurrentClient.map((client,idx)=>(
                <tr>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap">{idx+1}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap">{client.client_name}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap font-semibold ">{Number(client.amount_given).toFixed(2)}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-red-500 px-4 whitespace-nowrap font-semibold ">{Number(client.Balance).toFixed(2)}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap font-semibold ">{Number(client.totalpay).toFixed(2)}</td>
                 
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap">{client.phone}</td>
                 
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap">{client.client_address}</td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap">
                    <span className={`${statusMaker(client.assignmentStatus?.toLowerCase())}`} >
                      {client.assignmentStatus}
                    </span>
                    </td>
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4 whitespace-nowrap">
                    {client.field_officer_name? client.field_officer_name:<p className="border border-green-600 text-green-500 px-2 rounded-sm bg-green-100">Not Assigned</p>}</td>
                  
                  <td className="py-3 border-b border-gray-200 text-center text-[15px] capitalize text-gray-800 px-4">
                    
                    <input type="checkbox"
                    className="disabled:cursor-not-allowed disabled:opacity-70 "
                    disabled ={client.assignmentStatus==='assigned'}
                     checked={SelectedClient.includes(client.client_id)}
                     onChange={()=>HandleSelected(client.client_id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
            
          </table>
         
         </div>
           
      <div className="flex justify-between px-3 py-2">
        {loading.fetchLoading ?
        <div className="py-3 px-4 animate-pulse bg-gray-100 w-45 rounded-sm "></div>:
         <div className="flex gap-2">
         <button 
         onClick={HandlePrevious}
         disabled={CurrentPage===1}
        className="text-gray-700 bg-gray-100 p-1.5 rounded-sm cursor-pointer border border-gray-300  hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-45">
          <ChevronLeft/>
        </button>
        <button 
        onClick={HandleNext}
        disabled={CurrentPage===TotalPages}
        className="text-gray-700 bg-gray-100 p-1.5 rounded-sm cursor-pointer border border-gray-300  hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-45">
          <ChevronRight/>
        </button>
        </div>
        }

        {loading.fetchLoading ?
        <div className="py-3 px-4 animate-pulse bg-gray-100 w-45 rounded-sm "></div>
        :
          <div className="flex gap-2 capitalize text-gray-800 text-[14px]">
          <p>showing:{(CurrentPage-1)*clientPerPage+1}</p>
           <p>To:{Math.min(CurrentPage*clientPerPage,CurrentClient.length)}</p>
           <p>of:{CurrentClient?.length}</p>
        </div>
        }
       
        {loading.fetchLoading ? 
        <div className="py-3 px-4 animate-pulse bg-gray-100 w-45 rounded-sm "></div>
        
        :
        <div>
              <button
              disabled={loading.AssignLoading||selectedFieldOfficer.length==0}
               onClick={HandleAssignClient}
              className="bg-blue-500 px-3 py-1.5 rounded-sm border-none outline-0 capitalize text-white
            hover:bg-blue-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-45">
              {loading.AssignLoading ? <span className="flex gap-1 items-center justify-center"><LoaderCircle size={18} className="animate-spin"/><p>Assigning...</p></span> :'assign selected' }</button>

        </div>
        } 
      
      </div>

      </div>
  )

}



export default AssignClientToOfficerModel