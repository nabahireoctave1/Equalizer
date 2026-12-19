import { Download, FaceAngry, LoaderCircle, X } from "lucide-react"
import { useState } from "react"
import api from "../api"

const DownLoadAssignedOfficerTrackingLoan = ({selectedOfficer,Onclose})=>{

    const [Loading,setLoading]=useState(null)

    const HandleDownLoadPdf=async ()=>{
         setLoading(true)
    try{
        
        const res= await api.get(`/Download-officer-assigned-borrower-loan-list/${selectedOfficer.officer_id}`,{
            responseType:'blob'
        });
     
        const blob= new Blob([res.data],{type:'application/pdf'})

     
        const url= window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        
        link.href=url;
        
        link.download='TrackingLoanLists.pdf';
       
        document.body.append(link);
        
        link.click();

        link.remove();
        window.URL.revokeObjectURL(url);
        

    }
    catch(err){

    } finally{
        setLoading(false);
    }

  }

   return (
    <div className="bg-white p-3 shadow-xl w-full max-w-sm rounded-sm h-fit pb-6">
         <div className="flex justify-end cursor-pointer ">
            <button className="cursor-pointer text-gray-800  " onClick={Onclose}><X   size={20}/></button>
         </div>
        <div className="animate-bounce flex justify-center">
            <span className="p-3 bg-blue-50 text-blue-500 rounded-full">
          <Download size={30} />
             
            </span>
        </div>
        <div className="flex justify-center flex-col items-center">
            <h2 className="text-xl uppercase text-gray-800 ">download Pdf</h2>
           <button
            onClick={HandleDownLoadPdf}
            disabled={Loading}
           className="py-2 bg-blue-500 rounded-sm text-white mt-3 outline-0 border-none 
           cursor-pointer  capitalize px-4 disabled:cursor-not-allowed disabled:opacity-60">
            {Loading ? <span className="flex gap-1 items-center justify-center "><LoaderCircle size={18} className="animate-spin"/><p>down loading...</p></span>:'Download' }</button>
        </div>

    </div>
   )


}


export default DownLoadAssignedOfficerTrackingLoan