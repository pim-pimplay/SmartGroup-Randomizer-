/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TreePine, Users, ListPlus, Shuffle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ExportButton from './components/ExportButton';
import ExportExcelButton from './components/ExportExcelButton';
import FileImporter from './components/FileImporter';
import { useForestStore } from './store/useForestStore';

export default function App() {
  const {
    courseName,
    instructor,
    studentInput,
    numGroups,
    groups,
    setCourseName,
    setInstructor,
    setStudentInput,
    setNumGroups,
    setGroups,
    resetAll
  } = useForestStore();

  // ฟังก์ชันสุ่มกลุ่มแบบยุติธรรม
  const randomizeGroups = () => {
    const students = studentInput
      .split('\n')
      .map(name => name.trim())
      .filter(name => name !== '');
    
    if (students.length === 0) return; // In a real app, maybe a toast or custom modal

    const shuffled = [...students].sort(() => Math.random() - 0.5);
    const newGroups: string[][] = Array.from({ length: numGroups }, () => []);
    
    shuffled.forEach((student, index) => {
      newGroups[index % numGroups].push(student);
    });

    setGroups(newGroups);
  };

  const clearAll = () => {
    resetAll();
  };

  return (
    <div 
      className="min-h-screen text-[#fdfbf7] p-4 md:p-8 font-sans selection:bg-[#a3b18a] selection:text-[#142616] relative overflow-x-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(20, 38, 22, 0.5), rgba(20, 38, 22, 0.5)), url("https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=2560")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Sunlight Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{ 
            opacity: [0.4, 0.6, 0.4],
            scale: [1, 1.1, 1],
            rotate: [0, 2, 0]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -top-[20%] -right-[10%] w-[80%] h-[80%] rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(255, 255, 200, 0.4) 0%, rgba(255, 255, 150, 0.1) 40%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        
        {/* God Rays */}
        <div className="absolute top-0 right-0 w-full h-full opacity-20">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ rotate: -45 + (i * 10), opacity: 0 }}
              animate={{ 
                opacity: [0.1, 0.3, 0.1],
                x: [0, 20, 0]
              }}
              transition={{ 
                duration: 8 + i, 
                repeat: Infinity, 
                delay: i * 2,
                ease: "easeInOut" 
              }}
              className="absolute top-[-50%] right-[-20%] w-[10%] h-[200%] origin-top"
              style={{
                background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 0%, transparent 80%)',
                filter: 'blur(40px)',
              }}
            />
          ))}
        </div>
      </div>

      {/* ส่วนหัวของแอป - สไตล์กระท่อมในป่า */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mb-10 text-center space-y-4"
      >
        <div className="inline-flex items-center justify-center p-3 bg-[#3d2b1f]/90 rounded-2xl shadow-xl border-2 border-[#5c4033]/50 backdrop-blur-sm">
          <TreePine className="w-8 h-8 text-[#a3b18a] mr-2" />
          <h1 className="text-3xl font-bold tracking-tight text-[#fdfbf7] font-serif">SmartGroup Forest</h1>
        </div>
        <p className="text-[#a3b18a] opacity-80">ห้องเรียนจำลองกลางป่าเวทมนตร์ จัดกลุ่มง่าย สบายใจอาจารย์</p>
      </motion.header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ฝั่งซ้าย: ข้อมูลนำเข้า (Input Section) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bg-[#a3b18a]/80 p-6 rounded-3xl border border-[#588157]/50 shadow-2xl backdrop-blur-md text-[#142616]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold flex items-center text-[#142616]">
                <ListPlus className="mr-2 w-5 h-5" /> เตรียมข้อมูลนักศึกษา
              </h2>
              <button 
                onClick={clearAll}
                className="text-[#a3b18a] hover:text-red-400 transition-colors p-2"
                title="ล้างข้อมูลทั้งหมด"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#344e41] font-bold mb-1">ชื่อรายวิชา / ชื่ออาจารย์</label>
                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="text" 
                    placeholder="วิชา..." 
                    className="bg-[#fdfbf7]/80 border border-[#588157]/30 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#588157] transition-all placeholder:text-[#142616]/30 text-[#142616]"
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                  />
                  <input 
                    type="text" 
                    placeholder="อาจารย์..." 
                    className="bg-[#fdfbf7]/80 border border-[#588157]/30 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#588157] transition-all placeholder:text-[#142616]/30 text-[#142616]"
                    value={instructor}
                    onChange={(e) => setInstructor(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#344e41] font-bold mb-1">รายชื่อนักศึกษา (1 ชื่อต่อ 1 บรรทัด)</label>
                <textarea 
                  rows={8}
                  className="w-full bg-[#fdfbf7]/80 border border-[#588157]/30 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#588157] transition-all placeholder:text-[#142616]/30 text-[#142616]"
                  placeholder="นาย สมชาย ใจดี&#10;นางสาว สมศรี มีสุข..."
                  value={studentInput}
                  onChange={(e) => setStudentInput(e.target.value)}
                />
                <FileImporter />
              </div>

              <div>
                <label className="block text-sm text-[#344e41] font-bold mb-2 text-center">แบ่งเป็น {numGroups} กลุ่ม</label>
                <input 
                  type="range" min="2" max="15" 
                  className="w-full accent-[#588157] cursor-pointer"
                  value={numGroups}
                  onChange={(e) => setNumGroups(parseInt(e.target.value))}
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={randomizeGroups}
                className="w-full bg-[#344e41] hover:bg-[#3a5a40] text-white font-bold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center group"
              >
                <Shuffle className="mr-2 w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                ร่ายมนตร์สุ่มกลุ่ม!
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ฝั่งขวา: ผลลัพธ์ (Result Section) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-7"
        >
          <AnimatePresence mode="wait">
            {groups.length > 0 ? (
              <motion.div 
                key="results"
                id="result-forest"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center bg-[#a3b18a]/90 p-4 rounded-2xl border border-[#588157]/50 shadow-lg backdrop-blur-md text-[#142616]">
                  <div>
                    <h3 className="font-bold text-lg">{courseName || 'ไม่ระบุวิชา'}</h3>
                    <p className="text-sm opacity-70">โดย {instructor || 'อาจารย์ผู้สอน'}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-end">
                    <ExportExcelButton 
                      groups={groups} 
                      courseName={courseName} 
                    />
                    <ExportButton 
                      targetId="result-forest" 
                      courseName={courseName} 
                      instructor={instructor} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {groups.map((group, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-[#fdfbf7]/90 text-[#142616] p-5 rounded-3xl shadow-lg border-t-8 border-[#588157] backdrop-blur-sm"
                    >
                      <div className="flex justify-between items-center mb-3 border-b border-[#588157]/20 pb-2">
                        <span className="font-bold text-[#344e41]">กลุ่มที่ {idx + 1}</span>
                        <span className="text-xs bg-[#588157]/20 px-2 py-1 rounded-full uppercase tracking-widest font-bold text-[#344e41]">
                          {group.length} คน
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {group.map((name, sIdx) => (
                          <li key={sIdx} className="flex items-center text-sm">
                            <div className="w-1.5 h-1.5 bg-[#588157] rounded-full mr-2"></div>
                            {name}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] border-2 border-dashed border-[#a3b18a]/30 bg-[#1b3320]/20 backdrop-blur-[2px] rounded-3xl flex flex-col items-center justify-center"
              >
                <Users className="w-16 h-16 mb-4" />
                <p className="text-xl">รอรายชื่อจากคุณอาจารย์อยู่นะครับ...</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}
