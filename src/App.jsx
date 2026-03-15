import { useState, useEffect, useCallback } from 'react';
import { getPoints } from './data';
import { subscribeToMembers, saveMember, addVisitToMember, removeMember, resetAllMembers } from './firebase';
import SmokeBackground from './components/SmokeBackground';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import LeaderboardCard from './components/LeaderboardCard';
import CheckInModal from './components/CheckInModal';
import AddMemberModal from './components/AddMemberModal';
import ProfileModal from './components/ProfileModal';

function App() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkInTarget, setCheckInTarget] = useState(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [profileTarget, setProfileTarget] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToMembers((data) => {
      setMembers(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const sorted = [...members].sort((a, b) => getPoints(b) - getPoints(a));

  const handleCheckIn = async (visit) => {
    await addVisitToMember(checkInTarget.id, visit);
    showToast(`💨 ${checkInTarget.name} checked in at ${visit.lounge}!`);
    setCheckInTarget(null);
  };

  const handleAddMember = async ({ name, avatar, phone }) => {
    const newMember = {
      id: `member-${Date.now()}`,
      name,
      avatar,
      phone,
      visits: [],
    };
    await saveMember(newMember);
    setShowAddMember(false);
    showToast(`👥 ${name} joined the squad!`);
  };

  const handleRemoveMember = async (id) => {
    await removeMember(id);
    showToast('Member removed');
  };

  const handleReset = async () => {
    await resetAllMembers();
    showToast('🔄 Leaderboard cleared!');
  };

  return (
    <div className="relative min-h-screen">
      <SmokeBackground />
      <Header
        onAddMember={() => setShowAddMember(true)}
        onReset={handleReset}
      />

      {loading ? (
        <div className="relative z-10 flex flex-col items-center justify-center py-20">
          <div className="text-6xl mb-4 animate-float">💨</div>
          <p className="text-smoke-400 text-lg">Loading leaderboard...</p>
        </div>
      ) : (
        <>
          <StatsBar members={members} />
          <main className="relative z-10 max-w-4xl mx-auto px-4 pb-20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold font-space text-white flex items-center gap-2">
                🏆 Rankings
              </h2>
              <div className="text-sm text-smoke-400">
                Sorted by points • Live sync
              </div>
            </div>

            <div className="space-y-3">
              {sorted.map((member, index) => (
                <LeaderboardCard
                  key={member.id}
                  member={member}
                  index={index}
                  onCheckIn={setCheckInTarget}
                  onViewProfile={setProfileTarget}
                />
              ))}
            </div>

            {members.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">💨</div>
                <p className="text-smoke-400 text-lg">No members yet. Add your squad!</p>
              </div>
            )}
          </main>
        </>
      )}

      {checkInTarget && (
        <CheckInModal
          member={checkInTarget}
          onClose={() => setCheckInTarget(null)}
          onSubmit={handleCheckIn}
        />
      )}

      {showAddMember && (
        <AddMemberModal
          onClose={() => setShowAddMember(false)}
          onSubmit={handleAddMember}
        />
      )}

      {profileTarget && (
        <ProfileModal
          member={profileTarget}
          onClose={() => setProfileTarget(null)}
          onRemove={handleRemoveMember}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up">
          <div className="bg-lounge-700 border border-purple-500/30 text-white px-6 py-3 rounded-2xl shadow-2xl shadow-purple-600/20 font-medium text-sm backdrop-blur-sm">
            {toast}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
