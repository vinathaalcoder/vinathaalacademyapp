import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMessageSquare, FiSend, FiThumbsUp, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/ui/Card';

const mockPosts = [
  {
    id: 1,
    author: "சுரேஷ் K",
    district: "மதுரை",
    time: "2 மணி நேரத்திற்கு முன்",
    content: "சிந்து சமவெளி நாகரிகத்தில் கப்பல் கட்டும் தளம் கண்டுபிடிக்கப்பட்ட இடம் லோத்தல் தானா? சில புத்தகங்களில் வேறு இடம் உள்ளதே?",
    likes: 12,
    replies: [
      { id: '101', author: "நித்யா S", role: "admin", content: "ஆம், குஜராத்தில் உள்ள 'லோத்தல்' (Lothal) தான் சிந்து சமவெளியின் மிக முக்கியமான மற்றும் ஒரே கப்பல் கட்டும் தளம் (Dockyard) ஆகும். இது வரலாற்று ஆய்வாளர்களால் உறுதி செய்யப்பட்டுள்ளது.", likes: 25 }
    ]
  },
  {
    id: 2,
    author: "வினதாள் மாணவர்",
    district: "சென்னை",
    time: "5 மணி நேரத்திற்கு முன்",
    content: "குடியரசு தலைவரின் அதிகாரம் மற்றும் கடமைகள் எந்த விதிகளுக்கு கீழ் வருகிறது என்பதை சுருக்கமாக கூற முடியுமா?",
    likes: 5,
    replies: []
  }
];

function Forum() {
  const { user } = useAuth();
  const [newPost, setNewPost] = useState('');

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto pb-24 md:pb-8 pt-6 h-full flex flex-col">
      <div className="mb-8">
        <h1 className="font-tamil text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <FiMessageSquare className="text-secondary" /> கலந்துரையாடல்
        </h1>
        <p className="text-textSecondary font-tamil">சக மாணவர்களுடன் இணைந்து சந்தேகங்களை தீர்த்துக்கொள்ளுங்கள்</p>
      </div>

      {/* Compose Box */}
      <GlassCard className="p-4 mb-8 border-primary/20">
         <div className="flex gap-4">
           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white shrink-0">
             {user?.displayName?.[0] || 'V'}
           </div>
           <div className="flex-1">
             <textarea 
               value={newPost}
               onChange={(e) => setNewPost(e.target.value)}
               placeholder="உங்கள் சந்தேகத்தை தமிழில் கேட்கவும்..."
               className="w-full bg-darkBg/50 border border-glass rounded-xl p-3 text-white font-tamil text-sm min-h-[100px] resize-y focus:border-primary focus:ring-1 focus:ring-primary transition-all mb-3"
             ></textarea>
             <div className="flex justify-end">
               <button 
                 disabled={!newPost.trim()}
                 className="bg-primary text-white font-tamil font-bold px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-[#ff8533] disabled:opacity-50 transition-all"
               >
                 பதிவிடுக <FiSend />
               </button>
             </div>
           </div>
         </div>
      </GlassCard>

      {/* Posts Feed */}
      <div className="space-y-6 flex-1">
        {mockPosts.map((post) => (
          <GlassCard key={post.id} className="p-5 border-l-2 border-l-glass">
             <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-glass flex items-center justify-center font-bold text-textSecondary text-xs">
                    {post.author[0]}
                  </div>
                  <div>
                    <p className="font-tamil font-bold text-sm text-white">{post.author} <span className="text-[10px] text-textSecondary ml-1 font-normal">• {post.district}</span></p>
                    <p className="font-tamil text-[10px] text-textSecondary">{post.time}</p>
                  </div>
                </div>
                <button className="text-textSecondary hover:text-error transition-colors p-1" title="Report">
                  <FiAlertCircle />
                </button>
             </div>

             <p className="font-tamil text-white text-[15px] leading-relaxed mb-4">
               {post.content}
             </p>

             <div className="flex items-center gap-6 border-t border-glass pt-3 mt-4">
                <button className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors text-sm font-tamil font-bold">
                  <FiThumbsUp /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-textSecondary hover:text-white transition-colors text-sm font-tamil font-bold">
                  <FiMessageSquare /> {post.replies.length} பதில்கள்
                </button>
             </div>

             {/* Replies */}
             {post.replies.length > 0 && (
               <div className="mt-4 space-y-3 pl-4 border-l-2 border-glass pt-2">
                 {post.replies.map(reply => (
                   <div key={reply.id} className="bg-darkBg/50 rounded-xl p-4 border border-glass">
                     <div className="flex items-center gap-2 mb-2">
                       <p className="font-tamil font-bold text-xs text-white">
                         {reply.author} 
                         {reply.role === 'admin' && <span className="ml-2 bg-error/20 text-error px-1.5 py-0.5 rounded-[4px] text-[10px]">ஆசிரியர்</span>}
                       </p>
                     </div>
                     <p className="font-tamil text-sm text-textSecondary leading-relaxed">{reply.content}</p>
                   </div>
                 ))}
               </div>
             )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export default Forum;
