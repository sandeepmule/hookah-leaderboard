import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, onValue, remove } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const membersRef = ref(db, 'members');

export function subscribeToMembers(callback) {
  return onValue(membersRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const members = Object.entries(data).map(([id, member]) => ({
        ...member,
        id,
        visits: member.visits ? Object.values(member.visits) : [],
      }));
      callback(members);
    } else {
      callback([]);
    }
  });
}

export function saveMember(member) {
  const { id, visits, ...rest } = member;
  const visitsObj = {};
  visits.forEach(v => { visitsObj[v.id] = v; });
  return set(ref(db, `members/${id}`), { ...rest, visits: visitsObj });
}

export function addVisitToMember(memberId, visit) {
  return set(ref(db, `members/${memberId}/visits/${visit.id}`), visit);
}

export function removeMember(memberId) {
  return remove(ref(db, `members/${memberId}`));
}

export function resetAllMembers() {
  return remove(membersRef);
}

export function seedMembers(members) {
  const data = {};
  members.forEach(m => {
    const { id, visits, ...rest } = m;
    const visitsObj = {};
    visits.forEach(v => { visitsObj[v.id] = v; });
    data[id] = { ...rest, visits: visitsObj };
  });
  return set(membersRef, data);
}
