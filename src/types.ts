export type Subject='maths'|'reasoning'|'english'|'hindi'|'rajgk'|'indgk'|'science'|'computer'|'current'|'teaching'
export type Origin='pyq'|'original'|'ai'
export interface Question{
  id:string;s:Subject;ch:string;t:string;d:1|2|3
  q:string;h?:string;fig?:string
  /** options: "English|हिन्दी" or an inline <svg> */
  o:string[];a:number
  ex:string;w:string;trick?:string;f?:string;mental?:string;alt?:string
  sec:number;src?:string;url?:string;date?:string;origin:Origin
  /** independently computed answer text, used by the checks only */
  chk?:string
  /** arithmetic expression that must equal the correct option (daily files) */
  calc?:string
}
