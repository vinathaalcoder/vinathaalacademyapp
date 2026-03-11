import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiActivity, FiCheckSquare, FiPlus, FiDownload, FiSearch } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/ui/Card';

const mockStudents = [
  { id: 1, name: "கார்த்திக் S", district: "சென்னை", joinDate: "2024-01-15", lastActive: "இன்று", exams: 45, avgScore: 82, status: "Active" },
  { id: 2, name: "பிரியா K", district: "மதுரை", joinDate: "2024-02-10", lastActive: "நேற்று", exams: 30, avgScore: 75, status: "Active" },
  { id: 3, name: "விஜய் M", district: "கோயம்புத்தூர்", joinDate: "2024-03-01", lastActive: "1 வாரம் முன்", exams: 12, avgScore: 60, status: "Inactive" },
  { id: 4, name: "அனிதா N", district: "திருச்சி", joinDate: "2024-03-05", lastActive: "இன்று", exams: 28, avgScore: 88, status: "Active" },
];

function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  if (user?.role !== 'admin') {
    return (
      <div className="h-screen flex flex-col items-center justify-center p-8 text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h1 className="font-tamil text-2xl font-bold text-error mb-2">அனுமதி மறுக்கப்பட்டது</h1>
        <p className="text-textSecondary">நிர்வாகிகளுக்கு மட்டுமே இந்தப் பக்கத்தை அணுக அனுமதி உள்ளது.</p>
      </div>
    );
  }

  const kpis = [
    { title: "மொத்த மாணவர்கள்", value: "1,254", icon: <FiUsers className="text-blue-400" />, trend: "+12%" },
    { title: "இன்று செயலில் உள்ளவர்கள்", value: "482", icon: <FiActivity className="text-success" />, trend: "+5%" },
    { title: "சராசரி தேர்வு மதிப்பெண்", value: "68%", icon: <FiCheckSquare className="text-secondary" />, trend: "-2%" },
    { title: "புதிய பதிவுகள் (இந்த வாரம்)", value: "85", icon: <FiPlus className="text-primary" />, trend: "+20%" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24 md:pb-8 h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="font-tamil text-3xl font-bold text-white mb-1">நிர்வாகம் (Admin)</h1>
          <p className="font-tamil text-sm text-textSecondary">Vinathaal Academy கட்டுப்பாட்டு மையம்</p>
        </div>
        <button className="flex items-center gap-2 bg-glass border border-glass px-4 py-2 rounded-lg text-sm text-white hover:bg-white/10 transition-colors">
          <FiDownload /> தரவிறக்கம் (CSV)
        </button>
      </div>

      <div className="flex gap-4 mb-6 border-b border-glass pb-1 overflow-x-auto hide-scrollbar">
        {['dashboard', 'students', 'content'].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`font-tamil font-bold pb-2 border-b-2 transition-all px-2 whitespace-nowrap capitalize ${activeTab === tab ? 'text-primary border-primary' : 'text-textSecondary border-transparent'}`}
           >
             {tab === 'dashboard' ? 'கண்ணோட்டம்' : tab === 'students' ? 'மாணவர்கள் பட்டியல்' : 'உள்ளடக்க மேலாண்மை'}
           </button>
        ))}
      </div>

      {activeTab === 'dashboard' && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-6">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {kpis.map((kpi, i) => (
                <GlassCard key={i} className="p-5 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 text-3xl opacity-20">{kpi.icon}</div>
                   <p className="font-tamil text-xs text-textSecondary mb-2">{kpi.title}</p>
                   <div className="flex items-end gap-3">
                     <h3 className="text-3xl font-bold text-white font-mono">{kpi.value}</h3>
                     <span className={`text-[10px] font-bold mb-1 ${kpi.trend.startsWith('+') ? 'text-success' : 'text-error'}`}>
                       {kpi.trend}
                     </span>
                   </div>
                </GlassCard>
              ))}
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GlassCard className="p-6 h-80 flex items-center justify-center border-glass">
                 <p className="text-textSecondary font-tamil">Chart: Daily Active Users (Recharts)</p>
              </GlassCard>
              <GlassCard className="p-6 h-80 flex items-center justify-center border-glass">
                 <p className="text-textSecondary font-tamil">Chart: District-wise Distribution</p>
              </GlassCard>
           </div>
        </motion.div>
      )}

      {activeTab === 'students' && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex-1 bg-darkBg/50 border border-glass rounded-xl overflow-hidden flex flex-col">
           <div className="p-4 border-b border-glass flex justify-between items-center bg-glass">
              <div className="relative w-full max-w-xs">
                 <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                 <input type="text" placeholder="பெயர் அல்லது மாவட்டம் மூலம் தேட..." className="w-full bg-darkBg border border-glass rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-primary outline-none" />
              </div>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left text-sm text-textSecondary font-tamil">
                <thead className="bg-darkBg/80 text-white font-bold border-b border-glass">
                   <tr>
                     <th className="px-6 py-4">பெயர்</th>
                     <th className="px-6 py-4">மாவட்டம்</th>
                     <th className="px-6 py-4">பதிவு செய்த நாள்</th>
                     <th className="px-6 py-4">கடைசி செயல்பாடு</th>
                     <th className="px-6 py-4">தேர்வுகள்</th>
                     <th className="px-6 py-4">சராசரி</th>
                     <th className="px-6 py-4">நிலை</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-glass/50">
                   {mockStudents.map(student => (
                     <tr key={student.id} className="hover:bg-glass/30 transition-colors">
                       <td className="px-6 py-4 font-bold text-white">{student.name}</td>
                       <td className="px-6 py-4">{student.district}</td>
                       <td className="px-6 py-4 font-mono text-xs">{student.joinDate}</td>
                       <td className="px-6 py-4">{student.lastActive}</td>
                       <td className="px-6 py-4 font-mono">{student.exams}</td>
                       <td className="px-6 py-4 font-mono font-bold text-primary">{student.avgScore}%</td>
                       <td className="px-6 py-4">
                         <span className={`px-2 py-1 rounded text-[10px] font-bold ${student.status === 'Active' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}`}>
                           {student.status}
                         </span>
                       </td>
                     </tr>
                   ))}
                </tbody>
             </table>
           </div>
        </motion.div>
      )}

      {activeTab === 'content' && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="max-w-2xl mx-auto w-full">
           <GlassCard className="p-6 md:p-8">
              <h2 className="font-tamil text-xl font-bold text-white mb-6 border-l-4 border-primary pl-3">புதிய கேள்வியை சேர்க்க</h2>
              
              <form className="space-y-4 font-tamil" onSubmit={(e) => e.preventDefault()}>
                 <div>
                   <label className="block text-xs text-textSecondary mb-1 pl-1">கேள்வி (தமிழில்)</label>
                   <textarea className="w-full bg-darkBg border border-glass rounded-lg p-3 text-white text-sm focus:border-primary outline-none min-h-[80px]"></textarea>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-textSecondary mb-1 pl-1">விருப்பம் A</label>
                      <input type="text" className="w-full bg-darkBg border border-glass rounded-lg p-2.5 text-white text-sm focus:border-primary outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-textSecondary mb-1 pl-1">விருப்பம் B</label>
                      <input type="text" className="w-full bg-darkBg border border-glass rounded-lg p-2.5 text-white text-sm focus:border-primary outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-textSecondary mb-1 pl-1">விருப்பம் C</label>
                      <input type="text" className="w-full bg-darkBg border border-glass rounded-lg p-2.5 text-white text-sm focus:border-primary outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-textSecondary mb-1 pl-1">விருப்பம் D</label>
                      <input type="text" className="w-full bg-darkBg border border-glass rounded-lg p-2.5 text-white text-sm focus:border-primary outline-none" />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-textSecondary mb-1 pl-1">சரியான விடை</label>
                      <select className="w-full bg-darkBg border border-glass rounded-lg p-2.5 text-white text-sm focus:border-primary outline-none">
                        <option>A</option><option>B</option><option>C</option><option>D</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-textSecondary mb-1 pl-1">பாடம்</label>
                      <select className="w-full bg-darkBg border border-glass rounded-lg p-2.5 text-white text-sm focus:border-primary outline-none">
                        <option>தமிழ்</option><option>GK</option><option>கணிதம்</option>
                      </select>
                    </div>
                 </div>

                 <div>
                   <label className="block text-xs text-textSecondary mb-1 pl-1">விளக்கம்</label>
                   <textarea className="w-full bg-darkBg border border-glass rounded-lg p-3 text-white text-sm focus:border-primary outline-none min-h-[60px]"></textarea>
                 </div>

                 <button className="w-full btn-primary py-3 rounded-lg flex justify-center items-center gap-2 mt-4">
                   <FiCheckSquare /> தரவுத்தளத்தில் சேமி
                 </button>
              </form>
           </GlassCard>
        </motion.div>
      )}

    </div>
  );
}

export default Admin;
