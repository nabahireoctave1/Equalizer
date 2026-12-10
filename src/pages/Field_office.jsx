import { Eye, Plus, UserCog, X } from 'lucide-react'
import { Ban, Pencil, Trash } from "lucide-react";
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import Field_officers_Activity from './Field_officers_Activity';

function Field_office() {

  const [openactivity,setOpenactivity]=useState(false)

  const [selectedOfficer,setSelectedOfficer]=useState(null)
  const [IsaddOfficerOpened,setIsaddAddofficerOpened]=useState(null);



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



  const [data,setData]=useState([
    {id:1,officer_id:23456,names:'John Doe',location:'Bunyoro',phone:'250 788 000 000',branch:'Rubavu live stock Hub',field_location:'Kampala' ,status:'active'},
    {id:2,officer_id:54656,names:'Alice Smith',location:'hoyima',phone:'250 789 000 000',branch:'akea service',field_location:'Hoima' ,status:'suspended'},
    {id:3,officer_id:23424,names:'cyusa Eddy',location:'kampala',phone:'26078453566467',branch:'kigali tech',field_location:'Mubende' ,status:'active'},
    {id:4,officer_id:90545,names:'steven lorence',location:'mubende',phone:'26078596564754',branch:'Alpha tech01',field_location:'Ankole' ,status:'active'},
  ])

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
    setIndexInedit(row.officer_id)
    setformData({...row});

  }

  const HandleChange= (e)=>{
    const {name,value}=e.target;
    setformData({...FormData,[name]:value})
  }




  const HandleSave= ()=>{
    alert('req submitted')
  }





  const InputBorderSwitcher= (field)=>`border w-full py-1.5 rounded-sm border-gray-200 
  bg-gray-50 text-gray-800 text-[15px] focus:ring-1 focus:ring-blue-600 outline-none px-2`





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
  <p onClick={()=>setIsaddAddofficerOpened(true)}>
    Register Officer</p></button>

</div>


</div>


</div>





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


{data.map((c,idx)=>(
<tr key={idx} className="border-t  text-sm border-gray-100 hover:bg-gray-50 transition">

<td className="p-3">{idx+1}</td>
<td className="p-3 capitalize whitespace-nowrap text-[15px] text-gray-800" >
{indexinEdit===c.officer_id ?
 <input value={FormData.names} type='text' name='names' onChange={HandleChange} 
 className={InputBorderSwitcher('names')}/>
:c.names

}


</td>

<td className="p-3 capitalize whitespace-nowrap text-[15px] text-gray-800">
  {indexinEdit ===c.officer_id ?
  <input value={FormData.location} type='text' name='location' onChange={HandleChange} 
  className={InputBorderSwitcher('location')}/> :
c.location

}
</td>

<td className="p-3 whitespace-nowrap text-[15px] text-gray-800">
{indexinEdit===c.officer_id ? 
<input value={FormData.phone} type='text' name='phone' onChange={HandleChange} 
className={InputBorderSwitcher('phone')}/>
:c.phone
}

</td>

<td className="py-3 capitalize whitespace-nowrap text-[15px] text-gray-800">
{
indexinEdit===c.officer_id ?  <select name='branch' className={InputBorderSwitcher('branch')}>
 <option value="Gungu">Gungu</option>
 <option value="Rugano">Rugano</option>
</select> :
c.branch
}


</td>
<td className="p-3 text-[14px]">
<span className={`${statusbadge(c.status)} px-3 py-1 rounded-md`}>
{t(`c.${c.status}`)}

</span>


</td>

<td className='py-3 capitalize whitespace-nowrap text-[15px] text-gray-800'> {
   indexinEdit===c.officer_id ? 
   <input value={FormData.field_location} type='text' name='field_location' onChange={HandleChange} 
className={InputBorderSwitcher('field_location')}/>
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
  {indexinEdit===c.officer_id  ? 
   
   <button 
    onClick={HandleSave}
   className='bg-green-500 px-3 py-1 border-none outline-0
    cursor-pointer text-white  rounded-sm capitalize hover:bg-green-600' >
    save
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
     <span onClick={CloseOpenedOfficerModel}><X size={20}/></span>
 </div>
  <div className='py-2'>
    <h1 className='text-lg font-black text-gray-800 uppercase'>
      Register new field officer</h1>
  </div>
   <div>
    <form>
      <label htmlFor="" className='capitalize text-gray-800 text-[15px]'> full Names</label><br></br>
      <input type="text"  name= 'names' className={InputBorderSwitcher('names')} 
      placeholder='Kampire joy'/><br></br>
      <label htmlFor="location" className='capitalize text-gray-800 text-[15px]'>location</label><br></br>
      <input type="text" name='location' className={InputBorderSwitcher('location')} 
      placeholder='Hoima'/><br></br>
       <label htmlFor="" className='capitalize text-gray-800 text-[15px]'>phone</label><br></br>
       <input type="text" name='phone' className={InputBorderSwitcher('phone')} 
       placeholder='6798724546'/><br></br>
       <label htmlFor="branch" className='capitalize text-gray-800 text-[15px]'>choose branch</label><br></br>
       <select type="text" name='branch' className={InputBorderSwitcher('branch')} >
        <option value="">Gungu</option>
        <option value="">Rugano</option>
       </select><br></br> 
      <label htmlFor="fieldlocation" className='capitalize text-gray-800 text-[15px]'>field</label><br></br>
         <input type="text" name='field_location' className={InputBorderSwitcher('phone')} 
       placeholder='Hoima'/><br></br>
      
       <div className='flex justify-end'>     
          <button className='px-3 py-2 bg-blue-500 my-2 rounded-sm text-white text-[15px]'>Register</button>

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