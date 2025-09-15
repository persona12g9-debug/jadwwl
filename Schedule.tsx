import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";

interface Subject {
  name: string;
  teacher: string;
  room: string;
  time: string;
}

interface DaySchedule {
  day: string;
  subjects: Subject[];
}

const scheduleData: DaySchedule[] = [
  {
    day: "Selasa",
    subjects: [
      { name: "Renungan Pagi", teacher: "", room: "", time: "06.30 - 06.50" },
      { name: "Bahasa Indonesia", teacher: "", room: "", time: "06.50 - 07.35" },
      { name: "Bahasa Indonesia", teacher: "", room: "", time: "07.35 - 08.20" },
      { name: "Matematika Wajib", teacher: "", room: "", time: "08.20 - 09.05" },
      { name: "Istirahat", teacher: "", room: "", time: "09.05 - 09.35" },
      { name: "PJOK", teacher: "", room: "", time: "09.35 - 10.20" },
      { name: "PJOK", teacher: "", room: "", time: "10.20 - 11.05" },
      { name: "PJOK", teacher: "", room: "", time: "11.05 - 11.50" },
      { name: "Sejarah Wajib", teacher: "", room: "", time: "11.50 - 12.35" },
      { name: "Istirahat", teacher: "", room: "", time: "12.35 - 13.05" },
      { name: "Mandarin", teacher: "", room: "", time: "13.05 - 13.50" },
      { name: "Native", teacher: "", room: "", time: "13.50 - 14.35" },
      { name: "PAK", teacher: "", room: "", time: "14.35 - 15.20" },
      { name: "", teacher: "", room: "", time: "" },
      { name: "", teacher: "", room: "", time: "" },
    ]
  }
];

const parseTime = (timeString: string) => {
  if (!timeString || timeString === "") return null;
  const [start] = timeString.split(" - ");
  const [hours, minutes] = start.split(".").map(Number);
  return hours * 60 + minutes; // Convert to minutes since midnight
};

const getCurrentActiveSubject = (subjects: Subject[]) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  for (let i = 0; i < subjects.length; i++) {
    const subject = subjects[i];
    if (!subject.time || subject.time === "") continue;
    
    const [start, end] = subject.time.split(" - ");
    const startMinutes = parseTime(start + " - ");
    const endMinutes = parseTime(end + " - ");
    
    if (startMinutes && endMinutes && currentMinutes >= startMinutes && currentMinutes < endMinutes) {
      return i;
    }
  }
  
  // If current time is past all scheduled times, highlight the last non-empty subject
  let lastSubjectIndex = -1;
  for (let i = subjects.length - 1; i >= 0; i--) {
    if (subjects[i].name && subjects[i].name !== "") {
      lastSubjectIndex = i;
      break;
    }
  }
  
  if (lastSubjectIndex >= 0) {
    const lastSubject = subjects[lastSubjectIndex];
    if (lastSubject.time) {
      const [, end] = lastSubject.time.split(" - ");
      const endMinutes = parseTime(end + " - ");
      if (endMinutes && currentMinutes >= endMinutes) {
        return lastSubjectIndex;
      }
    }
  }
  
  return -1; // No active subject
};

const Schedule = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 10); // Update every 10ms for instant response
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Club lighting beam effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Multiple animated light beams falling down */}
        <div className="absolute top-0 left-1/4 w-2 h-full bg-gradient-to-b from-cyan-400/40 via-cyan-400/20 to-transparent transform rotate-12 animate-light-beam origin-top" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
        <div className="absolute top-0 right-1/4 w-2 h-full bg-gradient-to-b from-purple-400/40 via-purple-400/20 to-transparent transform -rotate-12 animate-light-beam origin-top" style={{ animationDelay: '1s', animationDuration: '4.5s' }}></div>
        <div className="absolute top-0 left-1/2 w-2 h-full bg-gradient-to-b from-pink-400/40 via-pink-400/20 to-transparent transform rotate-6 animate-light-beam origin-top" style={{ animationDelay: '2s', animationDuration: '3.5s' }}></div>
        <div className="absolute top-0 left-1/6 w-2 h-full bg-gradient-to-b from-blue-400/40 via-blue-400/20 to-transparent transform -rotate-6 animate-light-beam origin-top" style={{ animationDelay: '0.5s', animationDuration: '4.2s' }}></div>
        <div className="absolute top-0 right-1/6 w-2 h-full bg-gradient-to-b from-yellow-400/40 via-yellow-400/20 to-transparent transform rotate-3 animate-light-beam origin-top" style={{ animationDelay: '1.5s', animationDuration: '3.8s' }}></div>
        <div className="absolute top-0 left-3/4 w-2 h-full bg-gradient-to-b from-green-400/40 via-green-400/20 to-transparent transform -rotate-8 animate-light-beam origin-top" style={{ animationDelay: '2.5s', animationDuration: '4.1s' }}></div>
        
        {/* Sweeping spotlight effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-conic from-transparent via-white/5 to-transparent animate-spin" style={{ animationDuration: '20s' }}></div>
        
        {/* Fog/smoke effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-gray-900/10 to-gray-900/30"></div>
      </div>

      <div className="relative z-10 container mx-auto pt-2 px-6 pb-6 space-y-8">
        {/* Neon light effect at the top */}
        <div className="fixed top-0 left-0 right-0 h-1 bg-blue-500 shadow-[0_0_20px_#3b82f6] animate-pulse z-20 pointer-events-none"></div>
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          Agenda WorkSpace XI4 !!
        </h1>
        <p className="text-lg font-bold bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 bg-clip-text text-transparent bg-[length:200%_200%] animate-rainbow">
          Kelas XI-4
        </p>
      </div>


      <div className="flex justify-center">
        <div className="w-full max-w-md">
          {scheduleData.map((dayData, index) => (
            <Card 
              key={dayData.day} 
              className="schedule-card backdrop-blur-sm bg-card/60 hover:bg-card/70 transition-all duration-500 hover:scale-[1.02] relative group overflow-hidden hover:animate-saber-glow"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Saber animation effects */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {/* First saber - cyan */}
                <div className="absolute bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_cyan] animate-saber-chase"></div>
                {/* Second saber - purple */}
                <div className="absolute bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_20px_purple] animate-saber-chase-2" style={{ animationDelay: '1.5s' }}></div>
              </div>
              
              <CardHeader className="pb-4">
                <CardTitle className="text-center text-2xl font-bold text-primary">
                  {dayData.day}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dayData.subjects.map((subject, subjectIndex) => {
                  const activeSubjectIndex = getCurrentActiveSubject(dayData.subjects);
                  const isActive = activeSubjectIndex === subjectIndex;
                  
                  return (
                    <div 
                      key={subjectIndex}
                      className={`p-4 rounded-lg border transition-all duration-300 hover:scale-[1.005] ${
                        isActive 
                          ? 'bg-pink-500/20 border-pink-500/50 shadow-lg shadow-pink-500/25' 
                          : 'bg-gradient-accent border-border/50 hover:border-primary/40'
                      }`}
                    >
                      <div className="time-slot mb-2 text-sm font-medium text-muted-foreground">{subject.time}</div>
                      <div className="subject text-lg font-semibold">{subject.name}</div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Petugas Section */}
      <div className="flex justify-center">
        <div className="w-full max-w-md mt-6">
          <Card className="schedule-card backdrop-blur-sm bg-card/60 hover:bg-card/70 transition-all duration-500 relative group overflow-hidden hover:animate-saber-glow">
            {/* Saber animation effects */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* First saber - cyan */}
              <div className="absolute bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_cyan] animate-saber-chase"></div>
              {/* Second saber - purple */}
              <div className="absolute bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_20px_purple] animate-saber-chase-2" style={{ animationDelay: '1.5s' }}></div>
            </div>
            
            <CardHeader className="pb-4">
              <CardTitle className="text-center text-xl font-bold text-primary">
                📋 PETUGAS RENUNGAN
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-left space-y-1">
                <div className="text-lg">
                  <span className="font-medium">• Lagu, Doa : Lovely</span>
                </div>
                <div className="text-lg">
                  <span className="font-medium">• Renungan, Doa : Dicko Samuel</span>
                </div>
                <div className="text-lg">
                  <span className="font-medium">• Doa Pulang : Elma</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tugas Section */}
      <div className="flex justify-center">
        <div className="w-full max-w-md mt-6">
          <Card className="schedule-card backdrop-blur-sm bg-card/60 hover:bg-card/70 transition-all duration-500 relative group overflow-hidden hover:animate-saber-glow">
            {/* Saber animation effects */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* First saber - cyan */}
              <div className="absolute bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_cyan] animate-saber-chase"></div>
              {/* Second saber - purple */}
              <div className="absolute bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_20px_purple] animate-saber-chase-2" style={{ animationDelay: '1.5s' }}></div>
            </div>
            
            <CardHeader className="pb-4">
              <CardTitle className="text-center text-xl font-bold text-primary">
                📚 TUGAS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              {/* WorkSpace XI4 Section */}
              <div className="space-y-3">
                <div 
                  className="p-3 rounded-lg bg-gradient-accent border border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                  onClick={() => window.open('https://www.notion.so/Agenda-WorkSpace-XI4-23134da2b55b801685b5e6938454b07c?source=copy_link', '_blank')}
                >
                  <div className="flex items-center justify-center">
                    <span className="text-lg font-semibold">WorkSpace XI4</span>
                  </div>
                </div>
              </div>

              {/* MAPEL WAJIB Section */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-orange-400">MAPEL WAJIB</h3>
                <div 
                  className="p-3 rounded-lg bg-gradient-accent border border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                  onClick={() => window.open('https://www.notion.so/24d34da2b55b80d48b7ed95137a780da?v=24d34da2b55b805996c0000c10c56883&source=copy_link', '_blank')}
                >
                  <div className="flex items-center space-x-2">
                    <span>😊</span>
                    <span className="text-sm">List Tugas XI-4 Mapel Wajib</span>
                  </div>
                </div>
                
              </div>

              {/* File PPTX Section */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-orange-400">File File PPTX Pembelajaran</h3>
                <div className="text-center">
                  <span 
                    className="text-blue-400 font-medium cursor-pointer hover:underline underline" 
                    onClick={() => window.open('https://drive.google.com/drive/folders/1hrVoZT5AgHYv21Vi5gnUCE0tZqP10nBY?usp=sharing', '_blank')}
                  >
                    CLICK DISINI
                  </span>
                </div>
              </div>

              {/* Jadwal PH Section */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-orange-400">Jadwal PH</h3>
              </div>
              <div className="space-y-2">
                <div 
                  className="p-3 rounded-lg bg-gradient-accent border border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                  onClick={() => window.open('https://www.notion.so/24e34da2b55b8032979ee54179cd6830?v=24e34da2b55b800bbefe000cf9cb58aa&source=copy_link', '_blank')}
                >
                  <div className="flex items-center space-x-2">
                    <span>😊</span>
                    <span className="text-sm">Kalender PH 📅📄 (Wajib+Pilihan)</span>
                  </div>
                </div>
              </div>

              {/* Bottom notice text */}
              <div className="text-center mt-4">
                <p className="text-red-400 text-sm font-medium">Semua Tabel Dalam Tabel Tugas Bisa Di Click Ya</p>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>

      {/* Pelita Renungan Section */}
      <div className="flex justify-center">
        <div className="w-full max-w-md mt-6">
          <Card 
            className="schedule-card backdrop-blur-sm bg-card/60 hover:bg-card/70 transition-all duration-500 hover:scale-[1.02] cursor-pointer"
            onClick={() => window.open('https://drive.google.com/drive/folders/1IunB03vJbSQNuHhRZxIw7D8tWclvRbtz?usp=sharing', '_blank')}
          >
            <CardContent className="py-6">
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                  Pelita Renungan
                </h2>
                <span className="text-xl font-semibold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                  CLICK DISINI
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      </div>
    </div>
  );
};

export default Schedule;