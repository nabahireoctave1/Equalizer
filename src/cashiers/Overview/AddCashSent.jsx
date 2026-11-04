import { LoaderCircle, X } from 'lucide-react'
import React, { useState } from 'react'
import api from '../../api'

export default function AddCashSent({Onclose}) {

    const [Loading,setLoading]=useState(null);
    const [Errors,setErrors]=useState({});
    const [formData,setformData]=useState({
        To:null,
        amount:null
    })



    const HandleChanges= (e)=>{
        const {name,value}=e.target;
        setformData((prev)=>({...prev,[name]:value}));
        setErrors((prev)=>({...prev,[name]:''}))

    }


    const HandleAdd= async(e)=>{
        e.preventDefault();
        setLoading(true);
        try{
            const res= await api.post('/add-cash-sent',formData);
            console.log(res);

        }


        catch(err){
            const data= err.response?.data;

            if(data.error){
                setErrors(data.error);
                return
            }

        } finally{
            setLoading(false);
        }
    }

    let inputstyle= (field)=>`
     ${Errors[field] ? 'border-red-500 focus:ring-1 focus:ring-red-400 bg-red-50':' focus:ring-1 focus:ring-blue-400 border-gray-200'}
         p-2 text-[15px] w-full border cursor-pointer text-gray-800
         rounded-sm outline-none `
  return (
    <div
     className='fixed inset-0 z-60 bg-black/20 flex justify-center items-center sm:items-start md:py-6 lg:py-8 '
    >

<div className='p-3 bg-white shadow-lg w-5/5 m-2  md:w-3/5 lg:w-2/5 rounded-sm h-fit'>
    <div className='flex justify-end '>
        <button onClick={Onclose} className='cursor-pointer hover:bg-gray-200 p-1.5 text-gray-700 rounded-full'>
            <X size={18}/></button>
    </div>


    <div>
     <form action="" onSubmit={HandleAdd}>
        <div>
       <label htmlFor="branch"  className='font-bold uppercase text-gray-800 text-[12px]'>To</label><br></br>
       <select type="text" name='To' onChange={HandleChanges} className={`capitalize ${inputstyle('To')} `}  >
         <option value="6574658">Gungu</option>
         <option value="890765">rugano</option>
         <option value="KeyJong">KeyJong</option>

       </select>
       <span className='text-[14px] text-red-500'>{Errors.To}</span>

</div>
    <div>
       <label htmlFor="amount" className='font-bold uppercase text-gray-800 text-[12px]'>Amount</label><br></br>
        <input type="text" placeholder='70000'   name='amount' onChange={HandleChanges} className={`${inputstyle('amount')}`} />
       <span className='text-[14px] text-red-500'>{Errors.amount}</span> 
       </div>
  
       <div className='flex justify-end mt-6 '>
        <button
         disabled={Errors?.amount||Errors?.To||Loading}
        className='px-4 bg-blue-400 py-1.5 rounded-sm text-white capitalize
          cursor-pointer text-[15px] outline-none border-none disabled:cursor-not-allowed 
          disabled:opacity-40'>{Loading ? 
          <span className='flex justify-center items-center gap-1'>
            <LoaderCircle size={18} className='animate-spin'/>
             saving...</span>:'Save'}</button>
       </div>


     </form>


    </div>



</div>





    </div>
  )
}
