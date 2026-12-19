
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../../api";
import { ChevronLeft, ChevronRight, LoaderCircle, X } from "lucide-react";
import Credit_Record from "../../client/Client_record";
import SkeletonCellLoader from "../../pages/SkeletonCellLoader";
const Demand = () => {
 const [currentPage,setCurrentPage]=useState(1);
 const [totalPages,setTotalPage]=useState(0)
const [messageKey,setmessageKey]=useState(null);
const [size,setsize]=useState(null);
const [currentDemand,setCurrentDemand]=useState([]);
const [totalRecord,setTotalRecord]=useState(null);
const [OpenRecordModel,setOpenRecordModel]=useState(null);
const [selectedClient,setselectedClient]=useState(null);
 const [Loading,setLoading]=useState({
  FetchDemandLoading:null,
  DemandApprovedIdInLoading:null,
  DemandRejectedIdInLoading:null
 });


const DemandPerPage=15;
const [sortBy, setSortBy] = useState("");

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
  };


const FetchCurrentDemands= async()=>{
  setLoading((prev)=>({...prev,FetchDemandLoading:true}))
   try{
     const res= await api.get(`/current-Demand?limit=${DemandPerPage}&page=${currentPage}`);
     setCurrentDemand(res.data?.demand);
     setTotalPage(res.data?.totalPage);
     setTotalRecord(res.data?.Totaldemand)
    

   }
   catch(err){

   }finally{
    setLoading((prev)=>({...prev,FetchDemandLoading:null}))
   }


}  

const SortedDemands= useMemo(()=>{
  const data=[...(currentDemand??[])];
  switch(sortBy){
    case'date':data.sort((first,second)=>new Date(second.created_at)-new Date(first.created_at));
    break;
    case'amount-desc':data.sort((first,second)=>Number(second.amount)-Number(first.amount));
    break;
    case'amount-asc':data.sort((first,second)=>Number(first.amount)-Number(second.amount));
    break;
    case 'existing-loan':data.sort((first,second)=>Number(second.loan_taken)-Number(first.loan_taken))

  }


  return data

},[currentDemand,sortBy]); 


useEffect(()=>{
  FetchCurrentDemands();
},[currentPage])




  const handleViewRecords = (client) => {
    setOpenRecordModel(true);
    setselectedClient(client);
  };

  const HandleNext=()=>{
    if(currentPage<totalPages) setCurrentPage(currentPage+1);
  }
  const HandlePrevious= ()=>{
    if(currentPage >1) setCurrentPage(currentPage-1);
    
  }


 const HandleApproveDemand= async (id,clientId)=>{
  setLoading((prev)=>({...prev,DemandApprovedIdInLoading:id}))
   try{
    const res= await api.put(`/approve-demand-req?clientId=${clientId}&&id=${id}`);
    console.log(res);

   }

   catch(err){

   } finally{
    setLoading((prev)=>({...prev,DemandApprovedIdInLoading:null}))
   }

 }



 const HandleRejectDemandReq= async(id,clientId)=>{
  setLoading((prev)=>({...prev,DemandRejectedIdInLoading:id}))
    try{
   
      const res= await api.put(`/reject-demand-req?clientId=${clientId}&&id=${id}`);
      console.log(res);

    }

    catch(err){

    } finally{
      setLoading((prev)=>({...prev,DemandRejectedIdInLoading:null}))
    }
 }


 const closeModel= ()=>{
  setselectedClient(null);
  setOpenRecordModel(null);
 }

  const {t} = useTranslation() 

  return (
    <div className="bg-gray-50 p-2 font-sans text-gray-800">
      <div className="max-w-full  bg-white rounded-md  border border-gray-100 overflow-hidden">
        
        <div className="p-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold tracking-wide">{t("demandListForClients")}</h3>
            <p className="text-blue-100 text-sm mt-1">{t("allOfficeAndFieldDemands")}</p>
            <p className="text-[14px] text-blue-200 mt-2 bg-blue-200/40 inline-block px-5 py-1 rounded-full">
              {t("sortRiskMetrics")}
            </p>
          </div>

          <div className="flex  flex-col sm:flex-row items-center gap-3 bg-white/10 p-2 rounded-lg backdrop-blur-sm self-stretch md:self-auto justify-between">
            <span className="text-sm font-semibold tracking-wider uppercase text-blue-200">{t("sortBy")}:</span>
            <select 
              value={sortBy} 
              onChange={handleSortChange}
              className="bg-gray-900 text-white text-sm rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
            >
              <option value="date">{t("dateRegistered")}</option>
              <option value="amount-desc">{t("demandAmountHighToLow")}</option>
              <option value="amount-asc">{t("demandAmountLowToHigh")}</option>
              <option value="existing-loan">{t("existingLoansCounter")}</option>
            </select>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider font-semibold border-b border-gray-200">
                <th className="px-2 py-3 whitespace-nowrap">{t("No")}</th>
                
                <th className="px-2 py-3 whitespace-nowrap">{t("names")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("contact")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("amount")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("businesstype")}</th>

                <th className="px-2 py-3 whitespace-nowrap">{t("businessName")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("businesslocation")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("guarantor")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("guarantorcontact")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("guarantoraddress")}</th>

                <th className="px-2 py-3 whitespace-nowrap">{t("existingLoan")}</th>
                <th className="px-2 py-3 whitespace-nowrap">{t("location")}</th>
                <th className="px-2 py-3 whitespace-nowrap text-center">{t("status")}</th>
                <th className="px-2 py-3 whitespace-nowrap text-center">{t("operation")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-[15px]">
              {Loading.FetchDemandLoading ? Array.from({length:5}).map((idx)=>(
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
                <td className="py-2 px-4"><SkeletonCellLoader/></td>
                </tr>
              )) 
                :SortedDemands?.map((client,_idx) => (
                <tr key={_idx} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-4 py-2 text-[15px] text-gray-800 whitespace-nowrap">{(currentPage-1)*DemandPerPage+_idx+1}</td>
                  <td className="px-4 py-2 text-[15px] text-gray-800 whitespace-nowrap capitalize">{client?.client_name}</td>
                  
                  <td className="px-4 py-2 text-gray-800 text-[15px] whitespace-nowrap">{client?.contact}</td>
                  
                  <td className="px-4 py-2  text-[18px]  text-gray-800  font-semibold whitespace-nowrap">
                    {Number(client?.amount).toFixed(2)} 
                  </td>
                  <td className="px-4 text-gray-800 whitespace-nowrap capitalize text-[15px]">{client?.businesstype}</td>
                  
                  <td className="px-4 py-2 text-gray-800 whitespace-nowrap capitalize text-[15px]">{client?.businessName}</td>
                  <td className="px-4 py-2 text-gray-800 whitespace-nowrap capitalize text-[15px]">{client?.businesslocation}</td>
                  <td className="px-4 py-2 text-gray-800 whitespace-nowrap capitalize text-[15px]">{client?.guarantor}</td>
                  
                  <td className="px-4 py-2 text-gray-800 whitespace-nowrap capitalize text-[15px]">{client?.guarantor_contact}</td>
                  <td className="px-4 py-2 text-gray-800 whitespace-nowrap capitalize text-[15px]">{client?.guarantor_address}</td>
                 
                  
                  <td className="px-4 py-2 font-medium whitespace-nowrap">
                    <span className={client?.loan_taken > 0 ? "text-amber-600 font-semibold" : "text-gray-600"}>
                      {client?.loan_taken} Loan Account{client?.loan_taken!== 1 && 's'}
                    </span>
                  </td>
                  
                  <td className="px-4 py-2 text-gray-700 capitalize text-[15px] tracking-wider whitespace-nowrap">{client?.client_location}</td>
                  <td className="px-4 py-2 text-center whitespace-nowrap">
                    <span className={`text-[14px]  px-3 py-1 rounded-sm capitalize
                     cursor-pointer ${
                      client?.status?.toLowerCase()==='pending' ? 'bg-yellow-500 text-white' :
                      client?.status?.toLowerCase() ==='rejected'? 'bg-red-100 text-red-700 border-red-500 border' 
                      :client.status?.toLowerCase()==='confirmed' ? 'bg-blue-50 text-blue-600 border border-blue-500':
                       ''
                    }`}>
                      {client?.status}
                    </span>
                  </td>
                  
                  <td className="px-4 py-2">
                    <div className="flex justify-center items-center gap-2">
                      <button 
                        onClick={() => handleViewRecords(client)}
                        className="text-[14px] bg-gray-100 hover:bg-blue-50 text-blue-600 py-1.5 px-3 rounded border border-gray-200 hover:border-blue-200 transition-all"
                      >
                        {t("records")}
                      </button>
                      
                      <button 
                        onClick={()=>HandleApproveDemand(client.id,client.client_id)}
                        disabled={client.status?.toLowerCase()==='confirmed'||client.status?.toLowerCase()==='rejected'}
                        className="text-[13px] capitalize bg-green-600 hover:bg-green-700
                         disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
                          text-white py-1.5 px-3 rounded transition-all shadow-sm"
                      >
                        {Loading.DemandApprovedIdInLoading===client.id ? <span className="flex gap-1 items-center">
                          <LoaderCircle size={18} className="animate-spin"/> <p>confirming...</p>
                        </span>:client.status?.toLowerCase()==='confirmed' ? 'Confirmed':'confirm'}
                      </button>
                      
                      <button 
                        onClick={()=>HandleRejectDemandReq(client.id,client.client_id)}
                        disabled ={client.status?.toLowerCase()==='rejected'||client.status?.toLowerCase()==='confirmed'}
                        className="text-[13px] capitalize bg-red-50 hover:bg-red-100 disabled:opacity-50
                         disabled:cursor-not-allowed text-red-600  py-1.5 px-3
                          rounded border border-red-200 transition-all cursor-pointer"
                      >
                        {Loading.DemandRejectedIdInLoading===client.id ? <span className="flex gap-1 items-center">
                          <LoaderCircle size={18} className="animate-spin"/> <p>Rejecting...</p>
                        </span>:client.status?.toLowerCase()==='rejected' ? 'rejected':'reject'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
         <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between ">
          
          {
            Loading.FetchDemandLoading ? 
             <div className="px-2 py-3 w-45 bg-gray-200 rounded-xs animate-pulse "></div>
            :

              <div className="flex gap-1   text-[15px] italic">
          <span className="flex gap-1.5 text-gray-700"><p>showing</p>{(currentPage-1)*DemandPerPage+1} </span>
          <span className="flex gap-1.5 text-gray-700"><p>to</p>:{Math.min(currentPage*DemandPerPage,totalRecord)} </span>
          <span className="flex gap-1.5 text-gray-700"><p>of</p>:{totalRecord}<p>Demand{totalRecord>1 &&'s'}</p> </span>
        </div>
          }
        

        {Loading.FetchDemandLoading ?
         <div className="px-2 py-4 w-45 bg-gray-200 rounded-xs animate-pulse "></div>
         :
           <div className="flex gap-3">
          <button onClick={HandlePrevious}
          disabled={currentPage===1}
          className="bg-gray-200 p-1.5 px-2 rounded-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"><ChevronLeft/></button>
          <button
          disabled={currentPage===totalPages}
           onClick={HandleNext} className="bg-gray-200 p-1.5 px-2 rounded-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"><ChevronRight/></button>
        </div>
         }
        
       
        </div>
      
      </div>

    {OpenRecordModel&&
      <div className="flex  fixed inset-0 z-50  justify-center bg-black/40  ">
       <div className="w-full p-8">
       <div className="flex  justify-between bg-white border-b border-gray-200  p-2 items-center">
        <span>
          <h2 className="text-2xl text-gray-800 font-semibold capitalize">{selectedClient?.client_name}</h2>
          <h2 className="text-[18px] text-gray-800 font-semibold capitalize">Ledger History</h2>
        </span>
        <span>
          <button  onClick={()=>closeModel()} className="cursor-pointer"><X size={20}/></button>
        </span>
       </div>
      <div>
        <Credit_Record clientId={selectedClient?.client_id} />
      </div>

       </div>

     </div>
     }
    
         
    </div>
  );
};

export default Demand;