


import { useEffect, useState } from 'react';
import Credit_Record from './Client_record';
import { 
  AlertTriangle, 
  User, 
  DollarSign, 
  Phone, 
  ShieldCheck, 
  Users, 
  Calendar, 
  BookOpen,
  Layers,
  X ,LockIcon,
  CircleAlert,
  Clock1,
  Clock
} from 'lucide-react';
import api from '../api';

const Defaulters = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);
    const [CurrentDefaulters,setCurentDefaulters]=useState([]);
    const [SelectedCategorie,setSelectedCategory]= useState('');


    const getDeliquencyLevel= (progress)=>{
        switch(progress){
            case progress<=10: return 'Low Deliquency'
            break; 
            case progress<=25 :return 'Moderate Deliquency'
            break;
            case  progress<=50: return 'High Deliquency'
             break;
             case progress <=75: return 'Serious Defaulter'
             break ;

             case progress<=100: return'Critial Defaulter'
             default :return 'Critial Defaulter'
        }
       
    }


    const FetchCurrentBranchDefaulters=async()=>{
        try{
            const res= await api.get('/current-defaulters');
            setCurentDefaulters(res?.data);

        }

        catch(err){
            
        }
    }

    

    useEffect(()=>{
    FetchCurrentBranchDefaulters();

    },[])

    const classifiedDefaulter= CurrentDefaulters.map((df)=>{
        const progress= Number(df?.overdueProgress);
        return {
            ...df,
            deliquenyLevel:getDeliquencyLevel(progress)
        }
    })

const filteredDefaulter= classifiedDefaulter.filter((df)=>(
    df?.deliquenyLevel?.toLowerCase().includes(SelectedCategorie?.toLowerCase())
))
    

const FormatDate= (date)=>{
    if(!date) return 
    
    return date.split('T')[0].split('-').reverse().join('/');
}
    const openCreditModal = (df) => {
        setSelectedClient(df);
        setIsModalOpen(true);
    };

    const closeCreditModal = () => {
        setIsModalOpen(false);
        setSelectedClient(null);
       };
       

       const DeliquencyMaker=(level)=>{
        switch (level){
            case 'Low Deliquency': return 'text-gray-800'
            break;
            case 'Moderate Deliquency': return 'text-yellow-500'
            break;

            case'High Deliquency': return 'text-red-400';
            break;
            case  'Serious Defaulter': return 'text-red-500 border border-red-600 bg-red-50 rounded-sm px-2';
            break;
            case 'Critial Defaulter' : return 'text-red-600 border border-red-600 bg-red-100 rounded-sm py-1 px-2'
        }
       }

    return (
        <>
            <div className=" w-full min-h-screen bg-gray-50 p-6 sm:p-10">
                 <div>
                    <h2 className='text-[15px]  capitalize text-gray-800'>Filter by deliquency level</h2>
                    <span>
                        <select  className='w-full border rounded-sm py-1.5 text-[15px] text-gray-800 border-gray-200 pb-2 mb-2 focus:right-2 outline-none
                         focus:ring-blue-500 cursor-pointer' >
                            <option value="Low">Low Deliquency</option>
                            <option value="Moderate">Moderate Deliquency</option>
                            <option value="High">High Deliquency</option>
                            <option value="serious">Serious Defaulter</option>
                            <option value="Critical">Critical Defaulter</option>
                        </select>
                    </span>

                   </div>
                <div className="max-w-full mx-auto bg-white rounded-xs  border border-gray-100 
                overflow-hidden">
                   
                  

                    <div className="overflow-x-auto w-full">
                        <table className="w-full text-left border-collapse whitespace-nowrap">
                            <thead>
                                <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-semibold tracking-wider border-b border-gray-200">
                                   <td className='py-4 px-4'>No</td>
                                    <th className="py-4 px-4">Names</th>
                                    <th className="py-4 px-4">Balance</th>
                                    <th className="py-4 px-4">unpaid Windows</th>
                                    <th className="py-4 px-4">Partial paid Windows</th>
                                    <th className="py-4 px-4">Contact</th>
                                    <th className="py-4 px-4">collateral</th>
                                    <th className="py-4 px-4">Guarantor</th>
                                    <th className="py-4 px-4">Guarantor contact</th>
                                    <th className="py-4 px-4">closing Date</th>
                                    <th>Deliquency level</th>
                                    <th className="py-4 px-4 text-center">Credit Book</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm text-gray-600">
                                {filteredDefaulter.map((df,idx) => (
                                    <tr key={idx} className="hover:bg-slate-50 
                                    transition-colors duration-150 odd:bg-white
                                     even:bg-gray-50/50">
                                       <td className='py-4 px-4 font-medium text-gray-900'>{idx+1}</td>
                                        <td className="py-4 px-4  text-gray-900">{df.client_name}</td>
                                        <td className="py-4 px-4 font-semibold text-[16px] text-red-600">{df.Balance}</td>
                                        <td className='py-4 px-4 text-red-500'>
                                            <span className='flex  gap-1 items-center bg-red-100 py-1  justify-center px-3 border
                                             border-red-600 rounded-sm animate-pulse'>
                                            <span><CircleAlert size={18}/></span>
                                            <h2> Overdue {df.overdueCounts} days</h2> 
                                             
                                            </span>
                                            </td>
                                        <td className='py-4 px-4 text-yellow-600'>
                                      <span className='flex  gap-1 items-center bg-yellow-100 py-1  px-2 justify-center border
                                             border-yellow-600 rounded-sm animate-pulse'>
                                            <span><Clock size={18}/></span>
                                            <h2>  {df.partial_paymentCounts} Partial Paid</h2> 
                                             
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-gray-500">{df.client_contact}</td>
                                        <td className="py-4 px-4 capitalize">
                                           {df.security_name}
                                        </td>
                                        <td className="py-4 px-4 capitalize">{df.guarantor_name}</td>
                                        <td className="py-4 px-4 text-gray-500">{df.guarantor_contacts}</td>
                                        <td className="py-4 px-4 text-gray-500">{FormatDate(df.loan_closingDate)}</td>
                                         <td>
                                            <span className={`${DeliquencyMaker(df?.deliquenyLevel)}`}>
                                                {df.deliquenyLevel}
                                                </span></td>
                                        <td className="py-4 px-4 text-center">
                                            <button 
                                                onClick={() => openCreditModal(df)}
                                                className="inline-flex items-center gap-1
                                                 px-3 py-1.5 text-xs font-medium text-white bg-green-600 rounded-md transition-colors cursor-pointer"
                                            >
                                                <BookOpen className="w-3.5 h-3.5" />
                                                Credit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 
                    sm:p-6 md:p-10 bg-gray-900/60 backdrop-blur-sm transition-opacity duration-300"
                    onClick={closeCreditModal} 
                >
                    <div 
                        className="relative w-full max-w-full max-h-[90vh] bg-white rounded-sm shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-emerald-600" />
                                <h3 className="text-lg font-bold text-gray-900">
                                    Credit Record: <span className="text-gray-600 font-medium">{selectedClient?.name}</span>
                                </h3>
                            </div>
                            <button 
                                onClick={closeCreditModal}
                                className="p-1.5 text-white
                                 bg-red-500 rounded-full transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                            <Credit_Record clientId={selectedClient?.client_id} />
                        </div>

                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                            <button
                                onClick={closeCreditModal}
                                className="px-4 py-2 text-sm font-medium text-white
                                  border border-gray-300 rounded-sm 
                                 bg-red-500 transition-colors cursor-pointer"
                            >
                                Close Window
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Defaulters;