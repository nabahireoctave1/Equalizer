import { ArrowLeftRight, ChevronLeft, ChevronRight, Download, Plus, TrendingDown, TrendingUp } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import AddCashSent from './AddCashSent'
import api from '../../api';
 import skeletonCellLoader from '../../pages/SkeletonCellLoader'
import SkeletonCellLoader from '../../pages/SkeletonCellLoader';

function Oparations() {

    const [openCashsent,setOpenSentCash]=useState(null);
    const [Senthistory,setSentHistory]=useState([])
    const [ReceiptHistory,setReceiptHistory]=useState([])
    const senthistoryPerPage=5;
    const [sentHistorycurrentPage,setSentHistorycurrentPage]=useState(1);
    const [ReceiptCurrentPage,setReceiptCurrentPage]=useState(1);
    const receiptHistoryPerPage=5; 
    const [cashReceiptTotalpg,setcashReceiptTotalpg]=useState(null);
    const [cashsenttotalPage,setCashSenttotalPages]= useState(null);
    const [messageKey,setmessageKey]=useState({
        receiptMessageKey:null,
        sentMessageKey:null
    })

    const [size,setSize]=useState({
        receiptHistoryErrorsize:null,
        sentHistoryErrorsize:null
    })

    const [Loading,setLoading]=useState({
    LoadReceiptHistory:null,
    LoadsentHistory:null
    })
 

    const OpenModel= ()=>{
        setOpenSentCash(true);
    }


    const CloseModel=()=>{setOpenSentCash(null)}


    const FetchCashSentHistory= async()=>{
        setLoading((prev)=>({...prev,LoadsentHistory:true}));
        try{

            const res= await api.get(`/get-current-branch-cash-sent?page=${sentHistorycurrentPage}&Limit=${senthistoryPerPage}`)
            if(res?.data){
                setSentHistory(res?.data.response);
                setCashSenttotalPages(res.data.totalPages);
            }

        }

        catch(err){

        }finally{
            setLoading((prev)=>({...prev,LoadsentHistory:null}))
        }
    }



    const FetchCurrentCashReceipt= async ()=>{
   setLoading((prev)=>({...prev,LoadReceiptHistory:true}))

   try{

    const res= await api.get(`/get-current-branch-cash-receipt?page=${ReceiptCurrentPage}&Limit=${receiptHistoryPerPage}`);
     if(res?.data){
        setReceiptHistory(res?.data.response);
        setcashReceiptTotalpg(res?.data.totalPages)
     }

   }

   catch(err){

   }finally {
    setLoading((prev)=>({...prev,LoadReceiptHistory:null}))
   }

    }

     useEffect(()=>{
   FetchCashSentHistory();
     },[sentHistorycurrentPage])


     useEffect(()=>{

    FetchCurrentCashReceipt();
    
   },[ReceiptCurrentPage])



   const FormatDate=(date)=>{
    if(!date) return;
    return date.split('T')[0].split('-').reverse().join('/')
   }

 console.log(Loading)

  return (
    <div>
    <div className='flex items-center gap-2 p-3 bg-white sticky top-20 border-b border-gray-300'>
        <span className='p-2 rounded-full bg-blue-500 text-white'>
            <ArrowLeftRight size={30}/>
        </span>
        <span>
        <h2 className='text-2xl font-extrabold text-gray-800 tracking-wide uppercase'>Oparations</h2>
        <h2 className='text-[15px]  capitalize text-gray-800'>Here you can track branch operations</h2>
          </span>
    </div>

    <div className='grid grid-cols-1 lg:grid-cols-2 gap-3 px-2 py-4'>
    
    <div className='border  rounded-sm shadow-md border-gray-200 bg-white overflow-auto'>
        <div>

 <div className='border-b  px-2 py-3 border-gray-200 items-center '>
        <div className='flex gap-1 items-center'>
            <span className='bg-green-100 p-2 rounded-full text-green-600'><TrendingDown size={18}/></span>
           <h2 className='text-2xl text-gray-800'>Inter branch Cash Reciept</h2>
        
        </div>
          
            
       </div>
        </div>
      

       <div className='overflow-auto p-3'>
        <table className='w-full'>
            <thead>
                <th className='text-[12px] text-gray-800 uppercase font-bold whitespace-nowrap'>No</th>
                <th className='text-[12px] text-gray-800 uppercase font-bold whitespace-nowrap'>From</th>
                <th className='text-[12px] text-gray-800 uppercase font-bold whitespace-nowrap'>amount</th>
                <th className='text-[12px] text-gray-800 uppercase font-bold whitespace-nowrap'>Sent at</th>
                <th className='text-[12px] text-gray-800 uppercase font-bold whitespace-nowrap'>recieved at</th>

                <th className='text-[12px] text-gray-800 uppercase font-bold whitespace-nowrap'>Operation</th>
            </thead>
            <tbody>
               {Loading.LoadReceiptHistory ? Array.from({length:5}).map((idx)=>(
                <tr key={idx}>
                  <td className='py-2 px-4'><SkeletonCellLoader/></td>
                  <td className='py-2 px-4'><SkeletonCellLoader/></td>
                  <td className='py-2 px-4'><SkeletonCellLoader/></td>
                  <td className='py-2 px-4'><SkeletonCellLoader/></td>
                  <td className='py-2 px-4'><SkeletonCellLoader/></td>
                  <td className='py-2 px-4'><SkeletonCellLoader/></td>
                </tr>
               )):ReceiptHistory?.map((data,idx)=>(
              <tr>
              
                <td className='text-[15px] text-center p-2 border-b border-gray-200 text-gray-800 capitalize whitespace-nowrap'>{idx+1}</td>
                <td className='text-[15px] text-center p-2 border-b border-gray-200 text-gray-800 capitalize whitespace-nowrap'>{data.sender}</td>
                <td className='text-[18px] text-center p-2 border-b border-gray-200 text-gray-800 capitalize whitespace-nowrap font-semibold'>{Number(data.amount).toFixed(2)}</td>
                 <td className='text-[15px] text-center p-2 border-b border-gray-200 text-gray-800 capitalize whitespace-nowrap'>{FormatDate(data.create_at)}</td>
                 <td className='text-[15px] text-center p-2 border-b border-gray-200 text-gray-800 capitalize whitespace-nowrap'>
                   <span className={`${data.op_status?.toLowerCase()==='pending' ? 'bg-yellow-100 px-3 border border-yellow-500 text-yellow-600 animate-pulse py-1.5 rounded-full text-[14px]':''}`}>{data.op_status.toLowerCase()==='pending' ? 'Pending receipt':FormatDate(data.recieved_at)}</span>   </td>
                 <td className='text-[15px] text-center p-2 border-b border-gray-200 text-gray-800 capitalize whitespace-nowrap flex gap-2 items-center justify-center'>
                    <button className='px-2 bg-blue-50 border-blue-400 border rounded-sm 
                    text-[14px] outline-0  capitalize py-1.5 cursor-pointer text-blue-500'>Receive</button>
                 </td>
              </tr>
        ))}
            </tbody>
        </table>

        
      
       </div>
       
     <div className='flex justify-between items-center mt-2 py-2 px-4'>
        {Loading.LoadReceiptHistory ?
        <div className='py-3 px-4 rounded-sm  animate-pulse bg-gray-200'></div>
        :
            <button 
        disabled={ReceiptCurrentPage===1}
         onClick={()=>setReceiptCurrentPage((prev)=>prev-1)}
        className='p-1.5 rounded-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed 
        disabled:opacity-50 bg-gray-200'><ChevronLeft size={20}/></button>
        
        }
       {Loading.LoadReceiptHistory ?
       <div className='py-3 px-4 rounded-sm  animate-pulse bg-gray-200'></div>
       :
        <button
        disabled={ReceiptCurrentPage===cashReceiptTotalpg}
         onClick={()=>setReceiptCurrentPage((prev)=>prev+1)}
        className='p-1.5 rounded-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed
         disabled:opacity-50 bg-gray-200'><ChevronRight size={20}/></button>
      }
        </div>


    </div>

    <div className='border  rounded-sm shadow-md border-gray-200 bg-white'>
        <div className=''>
        <div className='border-b border-gray-100 pb-3  px-2 py-3'>
    <div className='flex gap-1 items-center'>
        <span className='bg-blue-50 p-2 rounded-full text-blue-600'>
            <TrendingUp size={18}/>
        </span>
        <h2 className='text-2xl text-gray-800'>Inter branch cash transfer</h2>
       </div>
       </div>

       <div className='flex justify-end  m-2 p-2 border-b border-gray-50'>
       <button onClick={OpenModel} className='py-1.5 rounded-sm text-white 
       font-semibold bg-blue-500 flex gap-1 items-center px-4 cursor-pointer outline-none   capitalize text-[14px]'>
        <Plus/>add sent</button>
       </div>
     
       </div>



       <div className='overflow-auto p-2'>
        <table className='w-full'>
            
         <thead>
            <th className='text-[12px] font-bold uppercase text-gray-800 whitespace-nowrap'>No</th>
            <th className='text-[12px] font-bold uppercase text-gray-800 whitespace-nowrap'>From</th>
            <th className='text-[12px] font-bold uppercase text-gray-800 whitespace-nowrap'>To</th>
            <th className='text-[12px] font-bold uppercase text-gray-800 whitespace-nowrap'>Amount</th>
            <th className='text-[12px] font-bold uppercase text-gray-800 whitespace-nowrap'>Sent at</th>
            <th className='text-[12px] font-bold uppercase text-gray-800 whitespace-nowrap'>status</th>
         </thead>

          <tbody>
            {Loading.LoadsentHistory ? Array.from({length:5}).map((idx)=>(
                <tr key={idx}>
                 <td className='py-2 px-4'><SkeletonCellLoader/></td>
                 <td className='py-2 px-4'><SkeletonCellLoader/></td>
                 <td className='py-2 px-4'><SkeletonCellLoader/></td>
                 <td className='py-2 px-4'><SkeletonCellLoader/></td>
                 <td className='py-2 px-4'><SkeletonCellLoader/></td>
                 <td className='py-2 px-4'><SkeletonCellLoader/></td>

                </tr>
            )) : Senthistory?.map((data,idx)=>(
                <tr key={idx}>
                  <td className='text-[15px]  text-gray-800 py-3 border-b border-gray-200 text-center'>{idx+1}</td>
                  <td className='text-[15px]  text-gray-800 py-3 border-b border-gray-200 text-center capitalize'>{data.sender}</td>
                  <td className='text-[15px]  text-gray-800 py-3 border-b border-gray-200 text-center capitalize'>{data.receiver}</td>
                  <td className='text-[18px] font-semibold  text-gray-800 py-3 border-b border-gray-200 text-center tracking-tight'>{Number(data.amount).toFixed(2)}</td>
                  <td className='text-[15px]  text-gray-800 py-3 border-b border-gray-200 text-center'>{FormatDate(data.create_at)}</td>
                  <td className='text-[14px]  text-gray-800 py-3 border-b border-gray-200 text-center'>
                    <span className={`
                    ${data.op_status.toLowerCase()==='pending' ? 'bg-yellow-100 border border-yellow-500 text-yellow-500 ':'bg-green-100 border border-green-500  text-green-800'}
                    px-3 py-2  rounded-sm  capitalize`}>{data.op_status}</span></td>
                </tr>
            ))}
          </tbody>

            
            </table>   
     



       </div>

     

     <div className='flex justify-between items-center mt-2 p-3'>
        {Loading.LoadsentHistory ?  
        <div className='px-4 py-3 bg-gray-200 animate-pulse rounded-sm'></div>
        :
          <button
        disabled={sentHistorycurrentPage===1}
         onClick={()=>setSentHistorycurrentPage((prev)=>prev-1)}
        className='p-1.5 rounded-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 bg-gray-200'><ChevronLeft/></button>
       
        }
      
       {Loading.LoadsentHistory ?  
       <div className='px-4 py-3 bg-gray-200 animate-pulse rounded-sm'></div>
       :
        <button 
        disabled={sentHistorycurrentPage===cashsenttotalPage}
         onClick={()=>setSentHistorycurrentPage((prev)=>prev+1)}
        className='p-1.5 rounded-sm text-gray-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 bg-gray-200'><ChevronRight/></button>
        
       }
       
       </div>
    </div>
    

    </div>

{openCashsent && 
<AddCashSent Onclose={CloseModel}/>

}
    </div>
  )
}

export default Oparations