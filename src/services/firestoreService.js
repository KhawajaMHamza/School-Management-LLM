import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, onSnapshot } from 'firebase/firestore'
import { db } from '../config/firebase'

export const COLLECTIONS = {
  STUDENTS: 'students',
  TEACHERS: 'teachers',
  SUBJECTS: 'subjects',
  CLASSES: 'classes',
  ADMISSIONS: 'admissions',
  FEES: 'fees',
  FEE_SUBMISSIONS: 'feeSubmissions',
  FEE_VOUCHERS: 'feeVouchers',
  SCHOOL: 'school',
  SYLLABUS: 'syllabus',
  TRANSFERS: 'transfers',
  EXAMS: 'exams',
}

export const ref = (collectionName) => collection(db, collectionName)
export const docRef = (collectionName, id) => doc(db, collectionName, id)

export const getAll = async (collectionName) => {
  const snap = await getDocs(ref(collectionName))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export const getById = async (collectionName, id) => {
  const snap = await getDoc(docRef(collectionName, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export const add = (collectionName, data) => addDoc(ref(collectionName), data)
export const update = (collectionName, id, data) => updateDoc(docRef(collectionName, id), data)
export const remove = (collectionName, id) => deleteDoc(docRef(collectionName, id))

export const listen = (collectionName, cb, options = {}) => {
  const q = options.query ? options.query(ref(collectionName)) : ref(collectionName)
  return onSnapshot(q, (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  })
}

export const makeQuery = (collectionName, constraints = []) => {
  return query(ref(collectionName), ...constraints)
}

// Compatibility aliases (some components expect these names)
export const addDocument = add
export const updateDocument = update
export const deleteDocument = remove
export const getDocument = getById
export const fetchAll = getAll
