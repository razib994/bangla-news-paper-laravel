import React, { useState } from 'react';
import { X, Radio, Volume2, VolumeX, Maximize, MessageSquare, Send } from 'lucide-react';

interface LiveTvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LiveTvModal: React.FC<LiveTvModalProps> = ({ isOpen, onClose }) => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<string[]>([
    'সত্যনিষ্ঠ সংবাদ প্রচারের জন্য জাগো নিউজকে ধন্যবাদ।',
    'তৃতীয় টার্মিনালের কাজ আসলেই প্রশংসনীয়।',
    'সরাসরি সম্প্রচার পরিষ্কার দেখা যাচ্ছে।'
  ]);

  if (!isOpen) return null;

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setComments([...comments, comment.trim()]);
    setComment('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-neutral-900 text-white rounded-xl w-full max-w-4xl overflow-hidden shadow-2xl border border-neutral-800 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-neutral-950 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2.5 py-0.5 rounded">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              লাইভ টিভি সম্প্রচার
            </span>
            <span className="text-xs text-neutral-400 hidden sm:inline">
              জাগো নিউজ ২৪ এইচডি স্টুডিও
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-1 rounded-full hover:bg-neutral-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video & Live Chat Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 flex-1 overflow-hidden">
          
          {/* Simulated Broadcast Player (2 Cols) */}
          <div className="lg:col-span-2 bg-black flex flex-col justify-between relative aspect-16/9 lg:aspect-auto p-4 min-h-[300px]">
            
            {/* Top Overlay Badge */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-red-600">jagonews24</span>
                <span className="text-xs bg-red-600 text-white font-bold px-1 rounded">LIVE</span>
              </div>
              <span className="text-xs text-neutral-300 bg-black/60 px-2 py-0.5 rounded">
                দর্শক: ৪২,৫০০+
              </span>
            </div>

            {/* Center Studio Mock Visual */}
            <div className="text-center my-auto">
              <div className="w-16 h-16 rounded-full bg-red-600/20 border border-red-500/40 text-red-500 mx-auto flex items-center justify-center mb-3">
                <Radio className="w-8 h-8 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-white">
                বিশেষ সংবাদ বুলেটিন ও সরাসরি টকশো
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                স্টুডিও থেকে সরাসরি সম্প্রচারিত হচ্ছে সমসাময়িক জাতীয় পরিস্থিতি
              </p>
            </div>

            {/* Bottom Ticker bar */}
            <div className="bg-red-700 text-white text-xs p-2 rounded flex items-center gap-2 overflow-hidden whitespace-nowrap">
              <span className="font-bold bg-white text-red-700 px-1.5 py-0.5 rounded text-[10px]">
                ব্রেকিং
              </span>
              <span className="animate-marquee">
                শাহজালাল বিমানবন্দরের তৃতীয় টার্মিনালে আধুনিক প্রযুক্তির স্বয়ংক্রিয় ই-গেট উদ্বোধন ১৫ ডিসেম্বর
              </span>
            </div>

          </div>

          {/* Live Comments / Chat (1 Col) */}
          <div className="bg-neutral-900 border-t lg:border-t-0 lg:border-l border-neutral-800 flex flex-col h-[280px] lg:h-auto">
            <div className="p-3 border-b border-neutral-800 flex items-center gap-1.5 text-xs font-bold text-neutral-300">
              <MessageSquare className="w-4 h-4 text-red-500" />
              <span>লাইভ আলোচনা</span>
            </div>

            <div className="flex-1 p-3 overflow-y-auto space-y-2 text-xs">
              {comments.map((c, i) => (
                <div key={i} className="bg-neutral-800/80 p-2 rounded text-neutral-200">
                  <span className="font-semibold text-red-400 block text-[10px]">
                    পাঠক #{i + 1}
                  </span>
                  {c}
                </div>
              ))}
            </div>

            <form onSubmit={handleSendComment} className="p-2 border-t border-neutral-800 flex gap-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="মতামত লিখুন..."
                className="flex-1 bg-neutral-800 border border-neutral-700 rounded px-2.5 py-1.5 text-xs text-white focus:outline-hidden focus:border-red-500"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};
