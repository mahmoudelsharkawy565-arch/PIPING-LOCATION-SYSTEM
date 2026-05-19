'use client';

import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import { Search, Database } from 'lucide-react';

const USERS = [
  {
    username: 'mahmoud',
    password: '1234',
    role: 'admin',
  },

  {
    username: 'sameh',
    password: '1234',
    role: 'user',
  },

  {
    username: 'khedr',
    password: '1234',
    role: 'user',
  },
];

type Material = {
  'ITEM No.': string;
  Size_1: string;
  Size_2: string;
  Sched_1: string;
  Sched_2: string;
  Description: string;
  LOCATION: string;
  'On hand': string;
};

export default function Page() {
  const [data, setData] = useState<Material[]>([]);
  const [results, setResults] = useState<Material[]>([]);
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<Material | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // LOGIN STATES
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [username, setUsername] = useState('');

  const [password, setPassword] = useState('');

  // DATE & TIME
  const now = new Date();

  const currentDate = now.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const currentTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  // GOOGLE SHEETS
  useEffect(() => {
    Papa.parse(
      'https://docs.google.com/spreadsheets/d/115QLkWzp-tMqefAaGfojAxDxSoHxjYo2KN9tKDKIY-8/gviz/tq?tqx=out:csv',
      {
        download: true,
        header: true,
        dynamicTyping: false,
        skipEmptyLines: true,

        complete: (result) => {
          const rows = result.data as Material[];

          setData(rows);
        },
      }
    );
  }, []);

  // LIVE SEARCH
  useEffect(() => {
    if (search.trim() === '') {
      setResults([]);
      setSelectedItem(null);
      return;
    }

    const value = search.toLowerCase();

    const filtered = data.filter((item) => {
      return (
        item['ITEM No.']?.toLowerCase().includes(value) ||
        item['Description']?.toLowerCase().includes(value) ||
        item['LOCATION']?.toLowerCase().includes(value)
      );
    });

    setResults(filtered);

    if (filtered.length > 0) {
      setSelectedItem(filtered[0]);
    } else {
      setSelectedItem(null);
    }
  }, [search, data]);

  // LOGIN FUNCTION
  const handleLogin = () => {
    const user = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      setIsLoggedIn(true);
    } else {
      alert('Wrong Username or Password');
    }
  };

  // LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <main
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-cover
          bg-center
          relative
          p-6
        "
        style={{
          backgroundImage: "url('/bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-[#020817]/40"></div>

        <div
          className="
            relative
            z-10
            w-full
            max-w-[500px]
            bg-[rgba(3,10,25,0.55)]
            backdrop-blur-[16px]
            border
            border-cyan-400/20
            rounded-[35px]
            p-6 md:p-10
            shadow-[0_0_50px_rgba(0,255,255,0.08)]
          "
        >
          <div className="text-center mb-12">
            <h1 className="text-2xl md:text-5xl font-bold text-[#F4F8FB]">
              LOGIN
            </h1>

            <p className="text-gray-300 mt-4 text-lg">PIPING LOCATION SYSTEM</p>
          </div>

          <div className="mb-6">
            <p className="text-gray-300 mb-3 text-lg">USERNAME</p>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="
                w-full
                bg-[#071633]/20
                border
                border-cyan-400/20
                rounded-2xl
                py-5
                px-6
                text-xl
                text-white
                outline-none
              "
            />
          </div>

          <div className="mb-10">
            <p className="text-gray-300 mb-3 text-lg">PASSWORD</p>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                bg-[#071633]/20
                border
                border-cyan-400/20
                rounded-2xl
                py-5
                px-6
                text-xl
                text-white
                outline-none
              "
            />
          </div>

          <button
            onClick={handleLogin}
            className="
              w-full
              bg-cyan-400
              hover:bg-cyan-300
              text-black
              font-bold
              text-xl
              py-5
              rounded-2xl
              transition-all
            "
          >
            LOGIN
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      className="
        min-h-screen
        text-[#F4F8FB]
        p-6
        bg-cover
        bg-center
        relative
      "
      style={{
        backgroundImage: "url('/bg.png')",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-[#020817]/5"></div>

      <div className="relative z-10">
        {/* HEADER */}
        <div
          className="bg-[#071633]/8 backdrop-blur-[14px] backdrop-saturate-150 border border-cyan-400/15 rounded-3xl overflow-visible
relative
z-50"
        >
          {/* TOP BAR */}
          <div className="flex justify-between items-center px-8 py-6 border-b border-white/10">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
              <Database size={42} className="text-cyan-400" />

              <div>
                <h1 className="text-2xl md:text-5xl font-bold tracking-wide">
                  PIPING LOCATION SYSTEM
                </h1>

                <p className="text-gray-300 mt-2 text-lg">
                  FIND MATERIAL - FIND LOCATION
                </p>
              </div>
            </div>

            {/* DATE + TIME */}
            <div className="hidden md:flex items-center gap-10 text-gray-300 text-lg">
              <div className="flex items-center gap-3">
                📅 {currentDate.toUpperCase()}
              </div>

              <div className="flex items-center gap-3">🕒 {currentTime}</div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
              <h2 className="text-2xl font-semibold whitespace-nowrap">
                SEARCH ITEM NO.
              </h2>

              <div className="relative flex-1">
                <Search
                  className="
                    absolute
                    right-5
                    top-1/2
                    -translate-y-1/2
                    text-cyan-300
                    z-20
                  "
                  size={30}
                />

                <input
                  type="text"
                  placeholder="Enter Item No."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowSuggestions(true);
                  }}
                  className="
                    w-full
                    bg-[#071633]/10
                    backdrop-blur-sm
                    border
                    border-cyan-500/20
                    rounded-2xl
                    py-5
                    px-6
                    text-base md:text-xl
                    text-[#F4F8FB]
                    placeholder:text-gray-300
                    outline-none
                    focus:border-cyan-400
                    transition-all
                  "
                />

                {/* LIVE SEARCH DROPDOWN */}
                {showSuggestions && search && results.length > 0 && (
                  <div
                    className="
      absolute
      top-[88px]
      left-0
      w-full
      bg-[#06101F]
      border
      border-cyan-400/20
      rounded-2xl
      overflow-hidden
      z-999
      shadow-[0_0_30px_rgba(0,255,255,0.08)]
      backdrop-blur-xl
      max-h-[320px]
      overflow-y-auto
    "
                  >
                    {results.slice(0, 100).map((item, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          setSelectedItem(item);
                          setSearch(item['ITEM No.']);
                          setShowSuggestions(false);
                        }}
                        className="
            px-6
            py-4
            cursor-pointer
            border-b
            border-white/5
            hover:bg-cyan-400/10
            transition-all
          "
                      >
                        <p className="text-cyan-300 text-lg font-bold">
                          {item['ITEM No.']}
                        </p>

                        <p className="text-gray-400 text-sm truncate mt-1">
                          {item.Description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* EMPTY STATE */}
        {!selectedItem && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {/* DESCRIPTION */}
            <div className="md:col-span-2 bg-[rgba(3,10,25,0.58)] backdrop-blur-sm border border-cyan-400/15 rounded-3xl p-10 min-h-[auto] md:min-h-[650px] shadow-[0_0_40px_rgba(0,255,255,0.08)]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-cyan-400 rounded-full"></div>

                <h2 className="text-[#F4F8FB] text-2xl md:text-[42px] font-bold tracking-[2px]">
                  DESCRIPTION
                </h2>
              </div>

              <div className="flex flex-col items-center justify-center h-[420px] text-center">
                <div className="w-36 h-36 rounded-full bg-cyan-400/10 flex items-center justify-center mb-10">
                  <span className="text-7xl">📋</span>
                </div>

                <h2 className="text-2xl md:text-5xl font-bold">
                  SEARCH TO VIEW
                </h2>

                <p className="text-gray-300 mt-8 text-2xl leading-[50px]">
                  Enter an Item No. to see material details
                </p>
              </div>
            </div>

            {/* LOCATION */}
            <div className="bg-[#071633]/8 backdrop-blur-sm border border-cyan-400/15 rounded-3xl p-8 min-h-[auto] md:min-h-[650px]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-cyan-400 rounded-full"></div>

                <h2 className="text-[#F4F8FB] text-2xl md:text-[42px] font-bold tracking-[2px]">
                  LOCATION
                </h2>
              </div>

              <div className="flex flex-col items-center justify-center h-[420px] text-center">
                <div className="w-36 h-36 rounded-full bg-cyan-400/10 flex items-center justify-center mb-10">
                  <span className="text-7xl">📍</span>
                </div>

                <h2 className="text-2xl md:text-5xl font-bold">
                  SEARCH TO VIEW
                </h2>

                <p className="text-gray-300 mt-8 text-2xl leading-[50px]">
                  Enter an Item No. to see location details
                </p>
              </div>
            </div>
          </div>
        )}

        {/* RESULTS */}
        {selectedItem && (
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {/* DESCRIPTION */}
            <div className="md:col-span-2 bg-[#071633]/8 backdrop-blur-sm border border-cyan-400/15 rounded-3xl p-10 min-h-[650px] shadow-[0_0_40px_rgba(0,255,255,0.08)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-cyan-400 rounded-full"></div>

                <h2 className="text-[#F4F8FB] text-2xl md:text-[42px] font-bold tracking-[2px]">
                  DESCRIPTION
                </h2>
              </div>

              <div className="mt-10">
                <p className="text-gray-400 text-xl">ITEM NO.</p>

                <h2 className="text-[#5EEBFF] text-4xl md:text-6xl font-bold mt-4 break-all">
                  {selectedItem['ITEM No.']}
                </h2>

                <div className="mt-12">
                  <p className="text-gray-400 text-xl">SIZE</p>

                  <h3 className="text-2xl md:text-5xl font-bold mt-4 text-[#CFE5F7]">
                    {String(selectedItem.Size_1)} ×{' '}
                    {String(selectedItem.Size_2)}
                  </h3>
                </div>

                <div className="mt-12">
                  <p className="text-gray-400 text-xl">SCHEDULE</p>

                  <h3 className="text-2xl md:text-5xl font-bold mt-4 text-[#CFE5F7]">
                    {String(selectedItem.Sched_1)} /{' '}
                    {String(selectedItem.Sched_2)}
                  </h3>
                </div>

                <div className="mt-12">
                  <p className="text-gray-400 text-xl">DESCRIPTION</p>

                  <p className="mt-6 text-3xl leading-[65px] break-words text-[#D6E6F2]">
                    {selectedItem.Description}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-col gap-6">
              {/* LOCATION */}
              <div className="bg-[rgba(7,20,40,0.45)] backdrop-blur-[12px] border border-cyan-900/70 rounded-[30px] p-10 min-h-[250px] md:min-h-[420px] shadow-[0_0_40px_rgba(0,255,255,0.08)] flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-16">
                  <div className="w-[6px] h-[50px] rounded-full bg-cyan-400"></div>

                  <h2 className="text-[#F4F8FB] text-2xl md:text-5xl font-bold tracking-wide">
                    LOCATION
                  </h2>
                </div>

                <h2 className="text-[#67E8F9] text-3xl md:text-6xl font-bold text-center leading-[90px] break-words drop-shadow-[0_0_25px_rgba(34,211,238,0.5)]">
                  {selectedItem.LOCATION}
                </h2>
              </div>

              {/* ON HAND */}
              <div className="bg-[rgba(7,20,40,0.45)] backdrop-blur-[12px] border border-green-900/70 rounded-[30px] p-8 shadow-[0_0_40px_rgba(34,197,94,0.08)]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-[6px] h-[40px] rounded-full bg-cyan-400"></div>

                  <h2 className="text-[#F4F8FB] text-2xl md:text-[42px] font-bold tracking-[2px]">
                    ON HAND
                  </h2>
                </div>

                <h2 className="text-[#67E8F9] text-4xl md:text-6xl font-bold text-center drop-shadow-[0_0_30px_rgba(34,197,94,0.7)]">
                  {String(selectedItem['On hand'] || 0)}
                </h2>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
