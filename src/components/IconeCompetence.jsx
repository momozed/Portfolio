import {
  SiApache,
  SiApachehadoop,
  SiApachehive,
  SiApachespark,
  SiC,
  SiDjango,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGo,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNvidia,
  SiPython,
  SiReact,
  SiTensorflow,
  SiUml,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import { GrOracle } from 'react-icons/gr'
import {
  LuArrowLeftRight,
  LuBinary,
  LuBoxes,
  LuBrain,
  LuCode,
  LuCpu,
  LuDatabase,
  LuEye,
  LuGitBranch,
  LuGlobe,
  LuLayers,
  LuMessageSquareText,
  LuNetwork,
  LuRoute,
  LuServer,
  LuShare2,
  LuShieldCheck,
  LuSparkles,
  LuSplit,
} from 'react-icons/lu'

const ICONES = {
  // Langages
  C: { Icon: SiC, color: '#A8B9CC' },
  Python: { Icon: SiPython, color: '#4B8BBE' },
  Java: { Icon: FaJava, color: '#F89820' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  SQL: { Icon: LuDatabase, color: '#60A5FA' },
  Golang: { Icon: SiGo, color: '#00ADD8' },
  CUDA: { Icon: SiNvidia, color: '#76B900' },

  // Frameworks
  Django: { Icon: SiDjango, color: '#44B78B' },
  ReactJS: { Icon: SiReact, color: '#61DAFB' },
  'React Native': { Icon: SiReact, color: '#61DAFB' },
  TensorFlow: { Icon: SiTensorflow, color: '#FF6F00' },
  OpenMP: { Icon: LuCpu, color: '#FFB703' },
  MPI: { Icon: LuNetwork, color: '#38BDF8' },

  // Bases de données
  MySQL: { Icon: SiMysql, color: '#5DA9E9' },
  Oracle: { Icon: GrOracle, color: '#FF4D4D' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  Firebase: { Icon: SiFirebase, color: '#FFCA28' },

  // Outils
  Docker: { Icon: SiDocker, color: '#2496ED' },
  Git: { Icon: SiGit, color: '#F05032' },
  Linux: { Icon: SiLinux, color: '#FCC624' },
  UML: { Icon: SiUml, color: '#FABD14' },
  'Design Patterns': { Icon: LuBoxes, color: '#C084FC' },
  Figma: { Icon: SiFigma, color: '#F24E1E' },

  // Réseaux et protocoles
  DHCP: { Icon: LuServer, color: '#38BDF8' },
  RIP: { Icon: LuRoute, color: '#FB923C' },
  OSPF: { Icon: LuShare2, color: '#34D399' },
  EIGRP: { Icon: LuGitBranch, color: '#A78BFA' },
  VLAN: { Icon: LuLayers, color: '#F472B6' },
  eBGP: { Icon: LuGlobe, color: '#60A5FA' },
  HSRP: { Icon: LuShieldCheck, color: '#FBBF24' },
  IPv6: { Icon: LuBinary, color: '#2DD4BF' },

  // Big Data
  HDFS: { Icon: SiApachehadoop, color: '#FFCC00' },
  MapReduce: { Icon: LuSplit, color: '#FB923C' },
  Pig: { Icon: SiApache, color: '#F472B6' },
  Hive: { Icon: SiApachehive, color: '#FDEE21' },
  Flume: { Icon: LuArrowLeftRight, color: '#38BDF8' },
  Spark: { Icon: SiApachespark, color: '#E25A1C' },

  // IA
  'Machine Learning': { Icon: LuBrain, color: '#A78BFA' },
  'Deep Learning': { Icon: LuSparkles, color: '#F472B6' },
  'Vision par ordinateur': { Icon: LuEye, color: '#38BDF8' },
  NLP: { Icon: LuMessageSquareText, color: '#34D399' },
}

export default function IconeCompetence({ nom }) {
  const entry = ICONES[nom] || { Icon: LuCode, color: '#FFB703' }
  const { Icon, color } = entry
  return <Icon className="competence-icone" style={{ color }} size={16} aria-hidden="true" />
}
