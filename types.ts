export type GradeLevel = '6th' | '7th' | '8th' | '9th' | '10th';
export type BoardType = 'CBSE' | 'ICSE' | 'HSEC';
export type SubjectType = 'Math' | 'Science' | 'Both';

export interface DemoFormData {
  studentName: string;
  grade: GradeLevel | '';
  board: BoardType | '';
  subject: SubjectType | '';
  parentMobile: string;
  preferredTime: string;
  message: string;
}

export interface EnrollFormData {
  studentName: string;
  grade: GradeLevel | '';
  board: BoardType | '';
  subjects: string;
  parentMobile: string;
  address: string;
}

export const PHONE_NUMBER = '918810296560'; // Country code + number without symbols
export const DISPLAY_PHONE = '8810296560';
export const FACULTY_NAME = 'Vinita Singh';
export const FACULTY_EXP = '11 Years';
