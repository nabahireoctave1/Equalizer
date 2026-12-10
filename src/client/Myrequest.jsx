import { CircleCheck, ClipboardList, LoaderCircle, X } from 'lucide-react';
import React, { useState } from 'react'
import api from '../api';

function Myrequest() {

  const [Error,setError]=useState({});
  const [phoneNum,setPhoneNum]=useState(null);
  const [Loading,setLoading]=useState(null);
const [CurrentReq,setCurrentReq]=useState([]);
const [size,setsize]=useState(null);
const [messagekey,setmessagekey]=useState(null)

const [OpenResultModel,setResultModel]=useState(null);
  const GetMyrequest= async (e)=>{
    e.preventDefault();
    setLoading(true);
    setError({});
    setmessagekey(null);
    setsize(null);
    try {
   const res= await  api.post('/get-myrequests',{phoneNum});
   setCurrentReq(res?.data);
   setResultModel(true);

    }
    catch(err){
      const data= err.response?.data;
       if(data?.error){
        setError(data.error)
        return
       }

       setmessagekey(data?.messagekey);
       setsize(data?.size)

    }finally{
      setLoading(null);
    }
  }


  const closeModel= ()=>{
    setResultModel(null);
  }


  const StatusMaker= (status)=>{
    switch (status) {
      case  'rejected': return 'text-red-500';
        
        break;

        case 'confirmed':return 'text-green-500'
        break;
        case 'pending': return 'text-yellow-500';
        break;
      default:
        break;
    }

  }


  const FormatDate= (date)=>{
   if(!date) return
   return date.split('T')[0].split('-').reverse().join('/');

  }


  const Inputstyle= (field)=>`
  ${Error[field] ?
     'bg-red-50 border-red-500 rounded-sm focus:ring-1 focus:ring-red-400'
    :'focus:ring-2 focus:ring-blue-400 border-gray-200'} 
w-full p-1.5 text-[15px] text-gray-800 border rounded-xs outline-none
           `

  return (
    <div className='m-3 mt-8'>
      <div className='animate-bounce-once'>
        <div className='flex items-center gap-1 mb-1'>
        <span className='bg-blue-400 p-2 rounded-sm text-white'>
          <ClipboardList size={30}/>
        </span>
        <span>
       <h2 className='text-2xl uppercase font-extrabold text-gray-800'>My request</h2>
      <p className='text-[15px] capitalize text-gray-800'>Here you can review your submitted requests</p>
        </span>       
      </div>

      <div>
        <form>
             <label htmlFor="" className='text-[13px] font-semibold uppercase text-gray-800 tracking-wide'>Phone No<sup>-</sup></label><br></br>
             <div className='flex gap-2'>        
            <input type="text" 
             onChange={(e)=>{setPhoneNum(e.target.value),setError({})}}
            placeholder='0798724546'  className={Inputstyle('phoneNum')}/>
            <button
            onClick={GetMyrequest}
            className='bg-blue-500 px-5 rounded-sm text-white text-[15px] cursor-pointer'>{Loading ? <span>
              <LoaderCircle size={20} className='animate-spin'/> 
            </span>:'Get'}</button>

            </div>
            <span className='text-red-500 text-[14px]'>
              {Error.phoneNum}
            </span>

 
        </form>
      </div>
      </div>

        {OpenResultModel &&
         <div className='fixed inset-0 z-50 bg-black/80 justify-center   flex p-6'>
            <div className='bg-white w-full max-w-4xl rounded-sm p-3 animate-bounce-once h-[50vh]'>
          <div className='flex justify-between p-2 border-b border-gray-50' >
            <span className='flex gap-2 items-center'>
              <CircleCheck size={30} className='text-blue-500'/>
              <h2 className='font-semibold text-2xl text-blue-600 uppercase'>Result</h2>
            </span>
            <span className='text-gray-600'>
              <X onClick={closeModel} size={20} className='cursor-pointer text-red-500'/>
            </span>
            
          </div>
          <div className='p-3 overflow-auto'>
            <table className='w-full'>
              <thead>
              <tr>
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>No<sup>-</sup></th> 
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>office</th>
               
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>names</th>
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>location</th>
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>contact </th>
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>Loan amount</th>
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>Requested at</th>
               
                <th className='text-[13px] text-gray-800 font-semibold uppercase whitespace-nowrap border border-gray-200 px-4 py-2'>Request status</th>

              </tr>
              </thead>

              <tbody>
             {CurrentReq?.map((req,idx)=>(
              <tr key={idx}>
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap'>{idx+1}</td>
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap capitalize '>{req.branch_name}</td>
                 
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap capitalize '>{req.client_name}</td>
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap capitalize'>{req.client_location}</td>
                
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap'>{req.contact}</td>
                
                 <td className='text-gray-800 text-[18px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap font-semibold'>{req.amount}</td>
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap capitalize'>{FormatDate(req.created_at)}</td>
                 <td className='text-gray-800 text-[15px] text-center px-4 border py-2 border-gray-200 whitespace-nowrap capitalize'>
                  <p className={`${StatusMaker(req?.status?.toLowerCase())}`}>{req.status}</p></td>
              </tr>
             ))}
              </tbody>
               </table>
          </div>
          </div>
          </div>
          } 


          {size===0 &&messagekey && 
          <div>

            <p>No Result found</p>
            <p>{messagekey}</p> 

          </div> }

          {size===1&&messagekey && <div>
             
             <p>Server error</p>
             <h2>{messagekey}</h2>
            
            </div>}
      
      </div>
  )
}

export default Myrequest