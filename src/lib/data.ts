export type Evidence = {
  id: string;
  name: string;
  caseId: string;
  uploader: string;
  dateAdded: string;
  status: 'Verified' | 'Pending' | 'Tampered';
  txHash: string;
};

export const evidences: Evidence[] = [
  {
    id: 'EV001',
    name: 'Security_Footage_Area51.mp4',
    caseId: 'CASE-2024-001',
    uploader: 'Agent K',
    dateAdded: '2024-07-21',
    status: 'Verified',
    txHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
  },
  {
    id: 'EV002',
    name: 'Encrypted_Drive_Image.img',
    caseId: 'CASE-2024-002',
    uploader: 'Agent J',
    dateAdded: '2024-07-20',
    status: 'Verified',
    txHash: '0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c',
  },
  {
    id: 'EV003',
    name: 'Financial_Records_Q1.xlsx',
    caseId: 'CASE-2024-001',
    uploader: 'Analyst M',
    dateAdded: '2024-07-19',
    status: 'Pending',
    txHash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
  },
  {
    id: 'EV004',
    name: 'Voice_Recording_Suspect.wav',
    caseId: 'CASE-2024-003',
    uploader: 'Agent K',
    dateAdded: '2024-07-18',
    status: 'Verified',
    txHash: '0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
  },
  {
    id: 'EV005',
    name: 'Email_Thread_ProjectX.eml',
    caseId: 'CASE-2024-002',
    uploader: 'Agent J',
    dateAdded: '2024-07-17',
    status: 'Tampered',
    txHash: '0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f',
  },
  {
    id: 'EV006',
    name: 'Server_Logs_July.log',
    caseId: 'CASE-2024-004',
    uploader: 'CyberSec O',
    dateAdded: '2024-07-16',
    status: 'Pending',
    txHash: '0x6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a',
  },
];
