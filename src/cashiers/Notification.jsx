

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import soket from  '../socket'
import socket from '../socket';
import { useEffect } from 'react';
const Notification = () => {

  const {t} = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [branch_notification,setbranch_notification]= useState([])
  const [stocknotification,setstockNofication]=useState([]);
  const [size,setSize]=useState({
    branchNotificationErrorsize:null,
    stocknotificationErrorsize:null
  })

  const [messageKey,setmessageKey]=useState({
    branchNotificationMessageKey:null,
    stockNotificationMessageKey:null
  })

  const [Error,setError]= useState({
    branchNotificationError:null,
    stockNotificationError:null
  })


  const systemAlerts = [

    {
      id: 2,
      title: t("lowMessageBalance"),
      description: t("lowMessageBalanceDescription"),
      meta: t("remainingMessages"),
      type: "warning",
      urgency: t("high")
    },
    {
      id: 3,
      title: t("officeReportDeadline"),
      description: t("officeReportDescription"),
      time: "Due within 2 hours",
      type: "info",
      urgency: t("medium")
    }
  ];






  const HandleNotificationResult= (result)=>{
     setbranch_notification(result);   
    socket.off('branch-notification-result',HandleNotificationResult);

  }

  const HandleNotificationNotfound= (result)=>{
    setSize((prev)=>({...prev,branchNotificationErrorsize:result.size})) 
    setmessageKey((prev)=>({...prev,branchNotificationMessageKey:result.messagekey}))
    socket.off('notification-not-found',HandleNotificationNotfound)
  }

  const HandleNotificationError= (err)=>{
   setError((prev)=>({...prev,branchNotificationError:err.messagekey}))
   setSize((prev)=>({...prev,branchNotificationErrorsize:err.size}))
    socket.off('fetch-notification-err',HandleNotificationError);
  }

  

  const HandleStockNotificationResult= (result)=>{
     setstockNofication(result);
     socket.off('stock-notification-result',HandleStockNotificationResult);
     
  }

  const HandleStockNotificationNotfound= (result)=>{
    setSize((prev)=>({...prev,stocknotificationErrorsize:result.size}));
    setmessageKey((prev)=>({...prev,stockNotificationMessageKey:result.messagekey}));
  socket.off('stock-notification-not-found',HandleStockNotificationNotfound);
  }

  const HandleStockNotificationError= (err)=>{
    setError((prev)=>({...prev,stockNotificationError:err.messagekey}));
    setSize((prev)=>({...prev,stocknotificationErrorsize:err.size}));
    socket.off('fetch-stock-notification-error',HandleStockNotificationError);
  }

useEffect(()=>{

 socket.emit('branch-notification');
socket.emit('branch-stock-notification');

  socket.on('branch-notification-result',HandleNotificationResult);
  socket.on('notification-not-found',HandleNotificationNotfound);
  socket.on('fetch-notification-err',HandleNotificationError);
  socket.on('stock-notification-result',HandleStockNotificationResult);
  socket.on('stock-notification-not-found',HandleStockNotificationNotfound);
  socket.on('fetch-stock-notification-error',HandleStockNotificationError);

 



  return ()=>{
    socket.off('branch-notification-result',HandleNotificationResult);
    socket.off('notification-not-found',HandleNotificationNotfound);
    socket.off('fetch-notification-err',HandleNotificationError);
    socket.off('stock-notification-result',HandleStockNotificationResult);
    socket.off('stock-notification-not-found',HandleStockNotificationNotfound);
    socket.off('fetch-stock-notification-err',HandleStockNotificationError);
  }

},[])
  

const FilteredStockNofication=stocknotification?.filter((stkn)=>{
  return (
    stkn?.client_name?.toLowerCase().includes(searchQuery?.toLowerCase())
  )
})
 

 const FilteredOfficeNotification = branch_notification.filter((notif)=>notif.Notification_type==='branch_operation');
 const FilteredSystemNotification= branch_notification.filter((notif)=>notif.Notification_type==='system');
 const FilteredManualynotification= branch_notification.filter((notif)=>notif.Notification_type==='manualy')
  


  return (
    <div className="min-h-screen w-full bg-gray-50 text-slate-800  ">
       <div className="flex flex-col sm:flex-row 
        sm:items-center justify-between bg-white py-3 px-5 top-0 sticky z-50
        gap-4 border-b border-gray-100 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{t("title")}</h1>
            <p className="text-[15px] text-gray-700 mt-1">{t("subtitle")}</p>
          </div>
        
        </div>
      <div className="max-w-7xl  space-y-8 mt-2 px-5 pt-3">
        
       

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-700 
              mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                {t("systemNotifications")}
              </h2>
              <div className="space-y-3">
                {FilteredSystemNotification.length>0 ? 
                <div>
                  {FilteredSystemNotification?.map((notif,idx) => (
                   <div key={idx} className={`${FilteredSystemNotification.length>1 ? 'border-b  pb-2 border-gray-100':''}`}>
                    <h2>{notif.notification_title}</h2>
                    <h2>{notif.message}</h2>
                   </div>
                ))}
                </div>
                :
                <div className='border p-3 border-gray-200 rounded-sm'>
                 <p className='text-[15px] text-gray-800 px-2'>No sytem Notification alert </p>  
                </div>
                
                }

                
              </div>
            </div>


            <div>
              <div className='flex gap-1 items-center  mb-3'>
                <span className='w-2 p-1  rounded-full bg-blue-600 '></span>
              <h2 className='text-[13px] uppercase font-semibold'>office Notification Center</h2>
             
              </div>
          {FilteredOfficeNotification.length>0 ? 
          <div  className={` bg-white border border-gray-200 rounded-sm p-3`}>
             {FilteredOfficeNotification?.map((notif,idx)=>(
                <div key={idx} className={`${FilteredOfficeNotification.length>1 ?'border-b  pb-2 border-gray-100 ':''}`}>
                  <h2>{notif.notification_title}</h2>
                  <h2>{notif.message}</h2>
                </div>
              ))}

          </div>:
          <div className='border p-3 border-gray-200 rounded-sm'>
           <p className='text-[15px] text-gray-800 px-2'> No office Notificaton alert</p>
            </div>}
             
            </div>

               <div>
                <span className='flex items-center gap-2'>
                  <div className='p-1 bg-green-500 w-2 rounded-full'>
                  </div>
                  <div>
                   <h2 className='text-[13px] uppercase font-semibold'>Admin notification center</h2>
                   <p className='text-[15px]'><span className='text-red-500 text-[14px]'>NB</span> : Admin notification can not translated </p>
                  </div>
                  

                </span>
              </div>

              {FilteredManualynotification?.length>0 ? 
              <div>
                {FilteredManualynotification?.map((notif,idx)=>(
                  <div key={idx}>
                  <h2>{notif.message}</h2>
                  </div>
                ))}
              </div>:
              <div className='border p-3 border-gray-200 rounded-sm'>
                <p className='text-[15px] text-gray-800 px-2'>No admin Notification alert</p>
                </div>}

          </div>

          <div className="bg-white border border-gray-100 
          rounded-md h-full p-5 space-y-4 self-start">
            <div>
            <h3 className="font-bold text-gray-800 text-lg">{t("securityMonitor")}</h3>
              <p className="text-[13px] text-gray-700">{t("securityMonitorDescription")}</p>
            </div>

            <div className="relative">
               <span className='absolute top-2 left-2'>
                <Search size={20}/>
              </span>
              <input 
                type="text"
                placeholder={t("searchPlaceholder")} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full text-sm pl-9 pr-4 py-2 rounded-md border border-gray-200 bg-gray-50
                 focus:bg-white focus:outline-none 
                focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all'
                />
                
             
            </div>

            <div className="space-y-3 max-h-100 overflow-y-auto pr-1">
              {FilteredStockNofication?.length > 0 ? (
                FilteredStockNofication.map((notif,idx) => (
                  <div 
                    key={idx} 
                    className={`p-2 rounded-md  border text-sm transition-colors ${
                      notif?.collateral_status=== t("released") 
                        ? 'bg-red-50 border-rose-100' 
                        : 'bg-gray-50 border-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center font-semibold mb-1">
                      <span className="text-slate-800 font-semibold">{notif.client_name}</span>
                      <span className={`px-2 py-1 rounded-full text-[12px] capitalize  ${
                      notif.collateral_status=== t("released") ? 'bg-red-100 text-red-600'
                         : 'bg-green-100 border  border-green-600 text-green-600'
                      }`}>
                      
                        {notif.collateral_status}
                      </span>
                    </div>
                    <div>
                    <p className="text-slate-800 font-semibold text-[13px]">{notif.collateralname}</p>

                    </div>
                    <div className="mt-2 text-[13px] text-gray-800">
                      <span className='uppercase text-yellow-500 '> {t("Loanid")} : {notif.loan_id}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-600 text-[14px]">
                 {t("noLogsFound")} "{searchQuery}"
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Notification;


