import { AppleIcon, ChevronLeft, ChevronRight, Eye, LoaderCircle, Plus, UserCog, X } from 'lucide-react'
import { Ban, Pencil, Trash } from "lucide-react";
import React, { use, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import Field_officers_Activity from './Field_officers_Activity';
import api from '../api';
function Field_office() {

  const [openactivity,setOpenactivity]=useState(false)

  const [selectedOfficer,setSelectedOfficer]=useState(null)
  const [IsaddOfficerOpened,setIsaddAddofficerOpened]=useState(null);
   const [currentbranches,setcurrentbranches]=useState([]);
   const [CurrentOfficers,setCurrentOfficers]=useState([])
  const [officerInfo,setofficerInfo]=useState({
    field_officer_name:null,
    location:null,
    contact:null,
    office:null,
    field_location:null
  })
 
  const [Errors,setError]=useState({});
  const [CatchUpdateError,setCatchupdateError]=useState({})
  const [loading,setloading]=useState({
    registerLoading:null,
    fetchLoading:null,
    updateLoading:null
  });


  const [fetchDataErrors,setfetchDataError]=useState({
    currentBranchError:null,
    fieldOfficerListError:null
  })


  const [FetchDataErrorsize,setFetchDataErrorSize]=useState({
    branchErrorSize:null,
    fieldOfficerListErrorSize:null
  })

  const HandleInputChanges= (e)=>{
   const {name,value}=e.target;
   setofficerInfo((prev)=>({
    ...prev,
    [name]:value
  }));

  setError((prev)=>({...prev,[name]:''}))

  }





  const openactivitymodel=(officer)=>{
    setSelectedOfficer(officer)
    setOpenactivity(true)
  }


  const closeactivity=()=>{
    setOpenactivity(false)
    setSelectedOfficer(null)
  }


  const CloseOpenedOfficerModel= (e)=>{
     e.preventDefault();
     setIsaddAddofficerOpened(null)
  }


  const {t}=useTranslation()

  const [indexinEdit,setIndexInedit]=useState(null);
  const [FormData,setformData]=useState({});

  const statusbadge=(status)=>{

    switch(status){

      case 'active':
        return 'bg-blue-50 text-blue-500  border border-blue-600 ';

      case 'suspended':
        return 'bg-red-50 text-red-500 border border-red-600';

      default:
        return 'bg-gray-100 text-gray-700'

    }
  }




  const startEdit=(row)=>{
    setIndexInedit(row.officer_id);
    setformData({...row,
      office:row.branch_id ?? row.branch_id ?? ""});
  }

  const HandleChange= (e)=>{
    const {name,value}=e.target;
    setformData({...FormData,[name]:value});
    setCatchupdateError({})
  }




  const HandleSave= async(officerId)=>{

   setloading({
    fetchLoading:null,
    registerLoading:null,
    LoadingIdInupdate:officerId
   })
   setCatchupdateError({});
   setError({});
    try{
      const res= await api.put(`/update-field-officer-Info/${officerId}`,FormData);
      console.log(res)
    

    }

    catch(err){
   const data=err.response?.data;
    if(data?.errors){
      setCatchupdateError(data.errors);
      return
    }
    }finally{
      setloading({
        fetchLoading:null,
        registerLoading:null,
        updateLoading:null
      })
    }

  }


  const HandleRegisterNewOfficer= async(e)=>{
    e.preventDefault();
    setError({})
    setCatchupdateError({});
    setloading({fetchLoading:null,registerLoading:true,LoadingIdInupdate:null});
    try{
        
     const res= await api.post('/save-field-officer-info',officerInfo);
    console.log(res);


    }

    catch(err){
          const data= err.response?.data

      if(data?.errors){
        setError(data?.errors);
        return
      }

    }
    finally{
      setloading({fetchLoading:null,registerLoading:null,LoadingIdInupdate:null})
    }
  }


  const FetchInformation= async()=>{

    setloading({
      fetchLoading:true,
      registerLoading:null,LoadingIdInupdate:null
    })
    try{
      
      const result= await Promise.allSettled([
        api.get('/current-branch'),
        api.get('/fetch-field-officer-list')
      ])

      const [branch,officerList]= result;
      if(branch.status==='fulfilled'){
        setcurrentbranches(branch.value.data);
      } else{
        const err= branch.reason;
         setFetchDataErrorSize((prev)=>({...prev,branchErrorSize:err.response?.data.size}));
         setfetchDataError((prev)=>({...prev,currentBranchError:err.response?.data.messagekey}));
      }

       if(officerList.status==='fulfilled'){
        setCurrentOfficers(officerList.value.data);
       }

       else{
        const err=officerList.reason;
         setFetchDataErrorSize((prev)=>({...prev,fieldOfficerListErrorSize:err.response?.data?.size}));
         setfetchDataError((prev)=>({...prev,fieldOfficerListError:err.response?.data?.messagekey}))

       }

    }
    catch(err){
      console.log(`API ERROR:${err}`)
    }finally{
      setloading({
        fetchLoading:null,
      registerLoading:null,
      LoadingIdInupdate:null 
         })
    }


  }


  useEffect(()=>{
   FetchInformation();
  },[])


  useEffect(()=>{
   if(currentbranches?.length>0){
    setofficerInfo((prev)=>({...prev,office:currentbranches[0].branch_id}))
   }
   
    
  },[loading.fetchLoading])
  
  const [currentPage,setcurrentPage]=useState(1);
   
  const OfficerPerPage=8;
  
  const start=(currentPage-1)*OfficerPerPage;
  const end= start+OfficerPerPage;
  
  const totalPages= Math.ceil(CurrentOfficers.length/OfficerPerPage);
  const paginatedData= CurrentOfficers.slice(start,end);

  
 const NextPage= ()=>{
  if(currentPage<totalPages) setcurrentPage(currentPage+1);
 }

 const PreviousPage= ()=>{
  if(currentPage>1) setcurrentPage(currentPage-1);
 }







  const InputBorderSwitcher= (field)=>`
  ${Errors[field] ? 'focus:ring-red-500 bg-red-50 border-red-500'
    :'focus:ring-blue-600 bg-gray-50 border-gray-200'}
  border w-full py-1.5 rounded-sm  focus:ring-1
   text-gray-800 text-[15px]  outline-none px-2`

const UpdateRowInputBorderSwitcher= (field)=>`
  ${CatchUpdateError[field] ? 'focus:ring-red-500 bg-red-50 border-red-500'
    :'focus:ring-blue-600 bg-gray-50 border-gray-200'}
  border w-full py-1.5 rounded-sm  focus:ring-1
   text-gray-800 text-[15px]  outline-none px-2`



return (

<div className='bg-gray-50 h-full'>


<div className='bg-white p-2 border-b border-gray-200'>


<div className='flex gap-2 items-center justify-between p-2'>
 <div className='flex gap-2 items-center'>
<span className='bg-blue-400 p-2 rounded-full'>

<UserCog size={30} className='text-white'/>

</span>


<h2 className='text-2xl uppercase font-extrabold text-gray-800'>

{t('c.field_officers')}

</h2>
</div>
<div>

 <button className='flex justify-between text-[14px] capitalize
  text-white bg-blue-500 px-4 py-2 rounded-sm cursor-pointer
   hover:bg-blue-600'>
  <Plus/>
  <p onClick={()=>{setIsaddAddofficerOpened(true)}}>
    Register Officer</p></button>

</div>


</div>


</div>





<div>
<div className="mt-6 px-4 overflow-x-auto w-full">

<table className="w-full border-collapse whitespace-nowrap">

<thead>

<tr className="bg-gray-50 text-left text-gray-600 uppercase text-[12px] border-b border-gray-200">

<th className="p-3">{t('c.no')}</th>
<th className="p-3">{t('c.names')}</th>
<th className="p-3">{t('location')}</th>
<th className="p-3">{t('c.phone')}</th>
<th className="p-3">{t('c.branch')}</th>
<th className="p-3">{t('c.status')}</th>
<th className="p-3">field</th>

<th className="p-3">{t('c.activity')}</th>
<th className="p-3">{t('c.manage')}</th>

</tr>

</thead>





<tbody>


{paginatedData.map((c,idx)=>(
<tr key={idx} className="border-t  text-sm border-gray-100 hover:bg-gray-50 transition">

<td className="p-3">{start+idx+1}</td>
<td className="p-3 capitalize whitespace-nowrap text-[15px] text-gray-800" >
{indexinEdit===c.officer_id ?
<div className='flex flex-col'>
 <input value={FormData.field_officer_name} type='text'
  name='field_officer_name'
   onChange={HandleChange} 
 className={UpdateRowInputBorderSwitcher('field_officer_name')}/>
 <span className='text-[12px] text-red-500 font-semibold'>{CatchUpdateError.field_officer_name}</span>
 </div>
:c.field_officer_name

}


</td>

<td className="p-3 capitalize whitespace-nowrap text-[15px] text-gray-800">
  {indexinEdit ===c.officer_id ?
  <div className='flex flex-col'> 
     <input value={FormData.location} type='text' name='location' onChange={HandleChange} 
  className={UpdateRowInputBorderSwitcher('location')}/> 
  <span className='text-[12px] font-semibold text-red-500'>{CatchUpdateError.location}</span>
  </div>
:
c.location

}
</td>

<td className="p-3 whitespace-nowrap text-[15px] text-gray-800">
{indexinEdit===c.officer_id ? 
<div className='flex flex-col'>
<input value={FormData.contact} type='text' name='contact' onChange={HandleChange} 
className={UpdateRowInputBorderSwitcher('contact')}/>
<span className='text-[12px] font-semibold text-red-500'>{CatchUpdateError.contact}</span>
</div>
:c.contact
}

</td>

<td className="py-3 capitalize whitespace-nowrap text-[15px] text-gray-800">
{
indexinEdit===c.officer_id ? 
<div>
  {currentbranches.length>0 &&
   <select name='office'
   onChange={HandleChange}
    className={`${UpdateRowInputBorderSwitcher('office')} capitalize`}>
    {currentbranches.map((b,idx)=>(
      <option key={idx} value={b.branch_id}>{b.branch_name}</option>
    ))}
</select>
  }
<p className='text-[12px] font-semibold text-red-500'>{CatchUpdateError.office}</p>
</div> :
c.branch_name
}


</td>
<td className="p-3 text-[14px]">
<span className={`${statusbadge(c.status)} px-3 py-1 rounded-md`}>
{t(`c.${c.status}`)}

</span>


</td>

<td className='py-3 capitalize whitespace-nowrap text-[15px] text-gray-800'> {
   indexinEdit===c.officer_id? 
   <div className='flex flex-col'>
   <input value={FormData.field_location} type='text' name='field_location' onChange={HandleChange} 
className={UpdateRowInputBorderSwitcher('field_location')}/>
  <span className='text-[12px] font-semibold text-red-500'>{CatchUpdateError.field_location}</span>
</div>
   :
   c.field_location
  }</td>

<td className="p-3">

<button className='mx-5 cursor-pointer'

onClick={()=>openactivitymodel(c)}

>

<Eye size={18} className="text-gray-700 hover:text-blue-400"/>

</button>


</td>






<td className="p-3 flex gap-2">
  {indexinEdit===c.officer_id ? 
      <button 
    onClick={()=>HandleSave(c.officer_id)}
   className='bg-green-500 px-3 py-1 border-none outline-0
    cursor-pointer text-white  rounded-sm capitalize hover:bg-green-600' >
    {loading.LoadingIdInupdate===c.officer_id ? <span><LoaderCircle size={18} className='animate-spin'/></span>:'save'}
   </button>
  :

  <button 
  onClick={()=>startEdit(c)}
className="p-1 cursor-pointer bg-blue-50 rounded"

>

<Pencil size={18} className="text-blue-400"/>

</button>
  
  }







<button className='cursor-pointer'>

<Ban size={18}/>

</button>



<button className='cursor-pointer'>

<Trash size={18}/>

</button>



</td>




</tr>


))}


</tbody>



</table>

</div>

<div className='px-1.5 mx-2 flex justify-between border-t border-gray-300 mt-2 py-4'>
 <button 
 onClick={PreviousPage}
 disabled={currentPage==1}
 className='bg-gray-300 p-1.5 rounded-sm text-gray-700 border border-gray-200 outline-0 cursor-pointer
 disabled:cursor-not-allowed disabled:opacity-45'>
  <ChevronLeft/>
 </button>
 <div className='flex gap-2  capitalize text-[15px] '>
  <p>showing: {start+1}</p>
  <p>To: {Math.min(end,CurrentOfficers?.length)}</p>
  <p>of: {CurrentOfficers.length} officer{`${CurrentOfficers.length>1 && 's'}`} </p>
 </div>
 <button 
 onClick={NextPage}
 disabled={currentPage===totalPages}
 className='bg-gray-300 p-1.5 rounded-sm text-gray-700 border border-gray-200 outline-0 cursor-pointer
 disabled:cursor-not-allowed disabled:opacity-45'><ChevronRight/></button>
</div>

</div>





{
openactivity && selectedOfficer &&

<div className="fixed inset-0 z-50 w-full h-screen p-2 md:p-4 lg:p-8   bg-black/90 dropblur-sm">

<Field_officers_Activity

Onclose={closeactivity}

name={selectedOfficer.names}

branch={selectedOfficer.branch}

/>


</div>

}


{IsaddOfficerOpened &&
<div className='fixed inset-0 z-50 bg-black/50 flex py-6  justify-center'>
<div className='flex  flex-col w-full max-w-3xl bg-white  h-fit p-6 rounded-sm shadow-2xl border border-gray-200'>
 <div className='flex justify-end '>
     <span className='cursor-pointer text-gray-700' onClick={CloseOpenedOfficerModel}><X size={20}/></span>
 </div>
  <div className='py-2'>
    <h1 className='text-lg font-black text-gray-800 uppercase'>
      Register new field officer</h1>
  </div>
   <div>
    <form>
      <div>
      <label htmlFor="" className='capitalize text-gray-800 text-[15px]'> full Names</label><br></br>
      <input type="text"  name= 'field_officer_name' 
      onChange={HandleInputChanges}
      className={InputBorderSwitcher('field_officer_name')} 
      placeholder='Kampire joy'/><br></br>
      <p className='text-red-500 text-[14px]'>{Errors.field_officer_name}</p>
      </div>
      <div>
          <label htmlFor="location" className='capitalize text-gray-800 text-[15px]'>location</label><br></br>
      <input type="text" name='location'
      onChange={HandleInputChanges}
      className={InputBorderSwitcher('location')} 
      placeholder='Hoima'/><br></br>
      <p className='text-red-500 text-[14px]'>{Errors.location}</p>
      </div>
   <div>
       <label htmlFor="" className='capitalize text-gray-800 text-[15px]'>phone</label><br></br>
       <input type="text" name='contact' 
       onChange={HandleInputChanges}
       className={InputBorderSwitcher('contact')} 
       placeholder='6798724546'/><br></br>
       <p className='text-red-500 text-[14px]'>{Errors.contact}</p>
       </div>
       <div>
       <label htmlFor="branch" className='capitalize text-gray-800 text-[15px]'>choose office</label><br></br>
      {currentbranches.length===0 ?
        <input type="text" defaultValue='Office Not found' />
      :<div>
        <select type="text" name='office' 
       onChange={HandleInputChanges}
       className={`${InputBorderSwitcher('office')} capitalize`} >
        {currentbranches.map((b,idx)=>(
          <option value={b.branch_id}>{b.branch_name}</option>
        ))}
       </select><br></br> 
      
       </div>
      
      }
       <p className='text-red-500 text-[14px]'>{Errors.office}</p>

      </div>

      <div>
      <label htmlFor="field_location" 
       className='capitalize text-gray-800 text-[15px]'>field</label><br></br>
         <input type="text" 
           onChange={HandleInputChanges}
          name='field_location' 
         className={InputBorderSwitcher('field_location')} 
       placeholder='Hoima'/><br></br>
       <p className='text-red-500 text-[14px]'>{Errors.field_location}</p>
       </div>
      
       <div className='flex justify-end'>     
          <button 
          onClick={HandleRegisterNewOfficer}
          disabled={loading.registerLoading}
          className='px-3 py-2 bg-blue-500 my-2 rounded-sm text-white text-[15px] disabled:cursor-not-allowed disabled:opacity-45'>
           {loading.registerLoading ? <span className='flex items-center justify-center gap-1'>
            <LoaderCircle size={18} className='animate-spin'/>
            <p>Registering...</p>
           </span>:'Register'} </button>

        </div>


    </form>
   </div>
    
  </div>
  </div>
  }



</div>


)

}


export default Field_office