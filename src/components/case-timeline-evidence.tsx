import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  Search,
  Filter,
  Play,
  MapPin,
  FileText,
  Video,
  Camera,
  Mic,
  Shield,
  Clock,
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  MoreVertical,
  Share2,
  Download,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Fingerprint,
  Activity,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Maximize2,
  ExternalLink,
  Calendar as CalendarIcon,
  Star,
  Check,
  Trash2,
  Link2,
  FolderTree
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Slider } from "./ui/slider";
import { Input } from "./ui/input";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import CalendarField from "../imports/CalendarField";
import SearchField from "../imports/SearchField";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { TagBadge } from "./tag-badge";

// Global Tags Registry with predefined colors
export const availableTags = [
  { id: 'tag-key-evidence', name: 'Key Evidence', color: 'red' },
  { id: 'tag-witness', name: 'Witness', color: 'blue' },
  { id: 'tag-suspect', name: 'Suspect', color: 'amber' },
  { id: 'tag-crime-scene', name: 'Crime Scene', color: 'purple' },
  { id: 'tag-weapon', name: 'Weapon', color: 'orange' },
  { id: 'tag-verified', name: 'Verified', color: 'green' },
  { id: 'tag-pending-review', name: 'Pending Review', color: 'yellow' },
  { id: 'tag-forensics', name: 'Forensics', color: 'cyan' },
  { id: 'tag-medical', name: 'Medical', color: 'pink' },
  { id: 'tag-chain-of-custody', name: 'Chain of Custody', color: 'slate' },
];

// Helper to get tag color classes
export const getTagColorClasses = (color: string) => {
  const colorMap: Record<string, { bg: string; text: string; hover: string }> = {
    red: { bg: 'bg-red-100', text: 'text-red-700', hover: 'hover:bg-red-200' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-700', hover: 'hover:bg-blue-200' },
    amber: { bg: 'bg-amber-100', text: 'text-amber-700', hover: 'hover:bg-amber-200' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-700', hover: 'hover:bg-purple-200' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-700', hover: 'hover:bg-orange-200' },
    green: { bg: 'bg-green-100', text: 'text-green-700', hover: 'hover:bg-green-200' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-700', hover: 'hover:bg-yellow-200' },
    cyan: { bg: 'bg-cyan-100', text: 'text-cyan-700', hover: 'hover:bg-cyan-200' },
    pink: { bg: 'bg-pink-100', text: 'text-pink-700', hover: 'hover:bg-pink-200' },
    slate: { bg: 'bg-slate-100', text: 'text-slate-700', hover: 'hover:bg-slate-200' },
  };
  return colorMap[color] || colorMap.slate;
};
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

// Mock Data based on Grok PRD
export const evidenceItemsRaw = [
  {
    id: "EV-2024-001",
    filename: "EV-2024-001_Initial_Contact_at_Scene.mp4",
    type: "video",
    source: "body_cam",
    officer: {
      name: "Ofc. Sarah Ramirez",
      badge: "492",
      avatar: "SR",
      color: "bg-blue-500",
      username: "sarah.ramirez"
    },
    timestamp: "10/14/2024 02:32:15 PM",
    duration: "12:45",
    title: "Initial Contact at Scene",
    description: "Body camera footage showing initial arrival and contact with subject.",
    aiSummary: "Subject seen discarding object at 00:14. Verbal altercation begins at 02:30.",
    gps: "37.7749° N, 122.4194° W",
    address: "400 block of Market St",
    hash: "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    status: "processed",
    redactions: 2,
    custodyEvents: 4,
    relatedAssets: ["EV-2024-015"],
    tags: ["tag-key-evidence", "tag-suspect", "tag-verified"]
  },
  {
    id: "EV-2024-002",
    filename: "EV-2024-002_911_Call_Recording.mp3",
    type: "audio",
    source: "radio",
    officer: {
      name: "Dispatch",
      badge: "D-12",
      avatar: "DP",
      color: "bg-slate-500",
      username: "dispatch"
    },
    timestamp: "10/14/2024 02:30:00 PM",
    duration: "01:20",
    title: "911 Call Recording",
    description: "Incoming 911 call reporting disturbance.",
    aiSummary: "Caller reports loud arguing and potential weapon.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 2,
    tags: ["tag-key-evidence", "tag-verified"]
  },
  {
    id: "EV-2024-003",
    filename: "EV-2024-003_Evidence_Marker_1_Weapon.jpg",
    type: "photo",
    source: "mobile",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "10/14/2024 03:15:00 PM",
    duration: null,
    title: "Evidence Marker #1",
    description: "Photo of discarded weapon found near dumpster.",
    aiSummary: "Object identified: Handgun, semi-automatic. Serial number visible.",
    gps: "37.7750° N, 122.4195° W",
    status: "processed",
    custodyEvents: 3,
    tags: ["tag-key-evidence", "tag-weapon", "tag-crime-scene", "tag-verified"]
  },
  {
    id: "EV-2024-004",
    filename: "EV-2024-004_Automated_Transcription_EV_2024_001.pdf",
    type: "document",
    source: "system",
    officer: {
      name: "System",
      badge: "SYS",
      avatar: "AI",
      color: "bg-emerald-500",
      username: "system"
    },
    timestamp: "10/14/2024 03:30:00 PM",
    duration: null,
    title: "Automated Transcription",
    description: "Full transcript of EV-2024-001 generated by AI engine.",
    aiSummary: "Keywords: 'Gun', 'Drop it', 'Hands up'.",
    gps: "N/A",
    status: "generated",
    custodyEvents: 1,
    tags: ["tag-forensics"]
  },
  {
    id: "SYS-2024-000",
    type: "casecreated",
    source: "system",
    officer: {
      name: "Colin Snypes",
      badge: "CS",
      avatar: "CS",
      color: "bg-purple-500",
      username: "colin.snypes"
    },
    timestamp: "10/14/2024 03:45:00 PM",
    duration: null,
    title: "Case Created",
    description: "created this case with a status of Active",
    aiSummary: "",
    gps: "N/A",
    status: "processed",
    custodyEvents: 0
  },
  {
    id: "SYS-2024-001",
    type: "share",
    source: "system",
    officer: {
      name: "Ofc. Sarah Ramirez",
      badge: "492",
      avatar: "SR",
      color: "bg-blue-500",
      username: "sarah.ramirez"
    },
    timestamp: "10/14/2024 04:00:00 PM",
    duration: null,
    title: "Case Shared",
    description: "shared this case with Det. Mike Chen",
    aiSummary: "",
    gps: "N/A",
    status: "processed",
    custodyEvents: 0
  },
  {
    id: "SYS-2024-003",
    type: "share",
    source: "system",
    officer: {
      name: "Colin Snypes",
      badge: "CS",
      avatar: "CS",
      color: "bg-purple-500",
      username: "colin.snypes"
    },
    timestamp: "10/14/2024 04:15:00 PM",
    duration: null,
    title: "Case Shared",
    description: "shared this case with external users Universal Agency: (colin.snypes@universalagency.com +1(763)3458877, tamira.bankole@universalagency.com +1(763)3456677)",
    aiSummary: "",
    gps: "N/A",
    status: "processed",
    custodyEvents: 0
  },
  {
    id: "SYS-2024-002",
    type: "log",
    source: "system",
    officer: {
      name: "System",
      badge: "SYS",
      avatar: "AI",
      color: "bg-slate-400",
      username: "system"
    },
    timestamp: "10/14/2024 04:30:00 PM",
    duration: null,
    title: "Evidence Logged",
    description: "logged EV-2024-003 at Central Storage",
    relatedId: "EV-2024-003",
    aiSummary: "",
    gps: "N/A",
    status: "processed",
    custodyEvents: 0
  },
  {
    id: "EV-2024-005",
    filename: "EV-2024-005_Shop_CCTV_External.mp4",
    type: "video",
    source: "cctv",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "10/14/2024 02:28:00 PM",
    duration: "05:00",
    title: "Shop CCTV External",
    description: "Surveillance footage retrieved from nearby convenience store.",
    aiSummary: "Vehicle matching suspect description enters frame at 14:29.",
    gps: "37.7748° N, 122.4192° W",
    status: "analyzing",
    custodyEvents: 2,
    tags: ["tag-key-evidence", "tag-crime-scene"]
  },
  // Additional Mock Data
  {
    id: "EV-2024-006",
    filename: "EV-2024-006_Suspect_Vehicle_Plate.jpg",
    type: "photo",
    source: "mobile",
    officer: {
      name: "Ofc. Sarah Ramirez",
      badge: "492",
      avatar: "SR",
      color: "bg-blue-500",
      username: "sarah.ramirez"
    },
    timestamp: "10/14/2024 04:45:00 PM",
    duration: null,
    title: "Suspect Vehicle",
    description: "Photo of suspect vehicle license plate.",
    aiSummary: "Plate identified: 7KJZ123. Match found in stolen vehicle database.",
    gps: "37.7752° N, 122.4198° W",
    status: "processed",
    custodyEvents: 2,
    tags: ["tag-suspect", "tag-verified"]
  },
  {
    id: "EV-2024-007",
    filename: "EV-2024-007_Suspect_Interview_Field.mp4",
    type: "video",
    source: "body_cam",
    officer: {
      name: "Sgt. David Ross",
      badge: "331",
      avatar: "DR",
      color: "bg-orange-500",
      username: "david.ross"
    },
    timestamp: "10/14/2024 05:10:30 PM",
    duration: "08:15",
    title: "Suspect Interview Field",
    relatedAssets: ["EV-2024-015"],
    description: "Field interview with suspect regarding vehicle possession.",
    aiSummary: "Suspect denies ownership. Mentions 'borrowing from a friend'.",
    gps: "37.7752° N, 122.4198° W",
    status: "processed",
    redactions: 1,
    custodyEvents: 3,
    tags: ["tag-suspect", "tag-key-evidence"]
  },
  {
    id: "EV-2024-008",
    filename: "EV-2024-008_Forensic_Report_Vehicle.pdf",
    type: "document",
    source: "system",
    officer: {
      name: "System",
      badge: "SYS",
      avatar: "AI",
      color: "bg-emerald-500",
      username: "system"
    },
    timestamp: "10/15/2024 09:00:00 AM",
    duration: null,
    title: "Forensic Report - Vehicle",
    description: "Initial forensic scan of recovered vehicle.",
    aiSummary: "Fingerprints recovered from steering wheel. Match probability 98%.",
    gps: "N/A",
    status: "generated",
    custodyEvents: 1,
    tags: ["tag-forensics", "tag-verified"]
  },
  {
    id: "EV-2024-009",
    filename: "EV-2024-009_Holding_Cell_Video.mp4",
    type: "video",
    source: "cctv",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "10/15/2024 10:30:00 AM",
    duration: "15:00",
    title: "Holding Cell Video",
    description: "Surveillance of suspect in holding cell 4.",
    aiSummary: "No significant movement. Suspect sleeping.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 2,
    tags: ["tag-suspect"]
  },
  {
    id: "EV-2024-010",
    filename: "EV-2024-010_Witness_Statement_John_Doe.mp3",
    type: "audio",
    source: "mobile",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "10/16/2024 02:00:00 PM",
    duration: "45:20",
    title: "Witness Statement - John Doe",
    description: "Recorded interview with key witness.",
    aiSummary: "Witness confirms seeing suspect enter the store at 14:25.",
    gps: "37.7749° N, 122.4194° W",
    status: "analyzing",
    custodyEvents: 2,
    tags: ["tag-key-evidence", "tag-witness"]
  },
  {
    id: "EV-2024-011",
    filename: "EV-2024-011_Search_Warrant_Residence.pdf",
    type: "document",
    source: "upload",
    officer: {
      name: "ADA Patricia Williams",
      badge: "PW",
      avatar: "PW",
      color: "bg-red-500",
      username: "patricia.williams"
    },
    timestamp: "11/01/2024 11:15:00 AM",
    duration: null,
    title: "Search Warrant - Residence",
    description: "Signed search warrant for suspect's primary residence.",
    aiSummary: "Authorized for electronic devices and financial records.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-suspect"]
  },
  {
    id: "EV-2024-012",
    filename: "EV-2024-012_Evidence_Photo_Laptop.jpg",
    type: "photo",
    source: "mobile",
    officer: {
      name: "Ofc. Sarah Ramirez",
      badge: "492",
      avatar: "SR",
      color: "bg-blue-500",
      username: "sarah.ramirez"
    },
    timestamp: "11/01/2024 01:45:00 PM",
    duration: null,
    title: "Evidence Photo - Laptop",
    description: "Photo of laptop seized from residence.",
    aiSummary: "MacBook Pro, Silver. Serial number recorded.",
    gps: "37.7800° N, 122.4200° W",
    status: "processed",
    custodyEvents: 2,
    tags: ["tag-suspect", "tag-crime-scene"]
  },
  {
    id: "EV-2024-013",
    filename: "EV-2024-013_Search_Warrant_Execution.mp4",
    type: "video",
    source: "body_cam",
    officer: {
      name: "Ofc. Sarah Ramirez",
      badge: "492",
      avatar: "SR",
      color: "bg-blue-500",
      username: "sarah.ramirez"
    },
    timestamp: "11/01/2024 01:30:00 PM",
    duration: "30:00",
    title: "Search Warrant Execution",
    description: "Entry and search of suspect residence.",
    aiSummary: "Entry made at 13:32. No occupants found.",
    gps: "37.7800° N, 122.4200° W",
    status: "processed",
    redactions: 5,
    custodyEvents: 4,
    tags: ["tag-suspect", "tag-key-evidence"]
  },
  {
    id: "EV-2024-014",
    filename: "EV-2024-014_Lab_Report_DNA.pdf",
    type: "document",
    source: "system",
    officer: {
      name: "System",
      badge: "SYS",
      avatar: "AI",
      color: "bg-emerald-500",
      username: "system"
    },
    timestamp: "12/15/2024 10:00:00 AM",
    duration: null,
    title: "Lab Report - DNA",
    description: "Final DNA analysis from weapon.",
    aiSummary: "Positive match to suspect. Probability >99.9%.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-key-evidence", "tag-forensics", "tag-verified"]
  },
  {
    id: "EV-2025-001",
    filename: "EV-2025-001_Court_Transport_Video.mp4",
    type: "video",
    source: "cctv",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "01/10/2025 09:15:00 AM",
    duration: "10:00",
    title: "Court Transport Video",
    description: "Transport of suspect to preliminary hearing.",
    aiSummary: "Transport uneventful.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 2,
    tags: ["tag-suspect"]
  },
  // Additional Expanded Mock Data
  {
    id: "EV-2024-015",
    filename: "EV-2024-015_Dashcam_Front_Unit_492.mp4",
    type: "video",
    source: "dash_cam",
    officer: {
      name: "Ofc. Sarah Ramirez",
      badge: "492",
      avatar: "SR",
      color: "bg-blue-500",
      username: "sarah.ramirez"
    },
    timestamp: "10/14/2024 02:32:10 PM",
    duration: "15:00",
    title: "Dashcam Front - Unit 492",
    description: "Front dashcam footage capturing approach to scene.",
    aiSummary: "Vehicle arrival. Suspect visible running at 00:10.",
    gps: "37.7749° N, 122.4194° W",
    status: "processed",
    custodyEvents: 2,
    isPrimary: true,
    relatedAssets: ["EV-2024-001", "EV-2024-007"],
    tags: ["tag-key-evidence", "tag-suspect", "tag-verified"]
  },
  {
    id: "EV-2024-016",
    filename: "EV-2024-016_Mobile_Extraction_Report.pdf",
    type: "document",
    source: "system",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "10/17/2024 09:00:00 AM",
    duration: null,
    title: "Mobile Extraction Report",
    description: "Cellebrite extraction report of suspect's iPhone.",
    aiSummary: "Texts discussing 'package' found. Geolocation places device at scene.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-key-evidence", "tag-suspect", "tag-forensics"]
  },
  {
    id: "EV-2024-017",
    filename: "EV-2024-017_Ballistics_Analysis.pdf",
    type: "document",
    source: "lab",
    officer: {
      name: "Lab Tech J. Smith",
      badge: "LAB-04",
      avatar: "JS",
      color: "bg-purple-500",
      username: "j.smith"
    },
    timestamp: "10/20/2024 02:15:00 PM",
    duration: null,
    title: "Ballistics Analysis",
    description: "Comparison of casing recovered at scene with seized firearm.",
    aiSummary: "Match confirmed. Firing pin impression consistent.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 2,
    tags: ["tag-key-evidence", "tag-weapon", "tag-verified"]
  },
  {
    id: "EV-2024-018",
    filename: "EV-2024-018_Jail_Call_Recording.mp3",
    type: "audio",
    source: "system",
    officer: {
      name: "System",
      badge: "SYS",
      avatar: "AI",
      color: "bg-emerald-500",
      username: "system"
    },
    timestamp: "10/25/2024 07:45:00 PM",
    duration: "12:30",
    title: "Jail Call Recording",
    description: "Outgoing call from suspect to unknown number.",
    aiSummary: "Suspect discusses hiding 'the other thing'.",
    gps: "N/A",
    status: "analyzing",
    custodyEvents: 1,
    tags: ["tag-key-evidence", "tag-suspect"]
  },
  {
    id: "EV-2024-019",
    filename: "EV-2024-019_Ring_Doorbell_Footage.mp4",
    type: "video",
    source: "cctv",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "11/05/2024 08:20:00 AM",
    duration: "02:15",
    title: "Ring Doorbell Footage",
    description: "Footage submitted by neighbor at 402 Market St.",
    owner: "Jane Doe (Neighbor)",
    aiSummary: "Subject seen running past camera 2 mins post-incident.",
    gps: "37.7751° N, 122.4196° W",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-key-evidence", "tag-suspect", "tag-witness"]
  },
  {
    id: "EV-2024-020",
    filename: "EV-2024-020_Bank_Records_Return.pdf",
    type: "document",
    source: "external",
    officer: {
      name: "ADA Patricia Williams",
      badge: "PW",
      avatar: "PW",
      color: "bg-red-500",
      username: "patricia.williams"
    },
    timestamp: "11/10/2024 11:00:00 AM",
    duration: null,
    title: "Bank Records Return",
    description: "Response to subpoena for Chase Bank records.",
    aiSummary: "Suspicious cash withdrawal of $5,000 on Oct 13.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-suspect", "tag-forensics"]
  },
  {
    id: "EV-2024-021",
    filename: "EV-2024-021_Social_Media_Cloud_Extract.pdf",
    type: "document",
    source: "system",
    officer: {
      name: "Det. Mike Chen",
      badge: "884",
      avatar: "MC",
      color: "bg-indigo-500",
      username: "mike.chen"
    },
    timestamp: "11/20/2024 04:30:00 PM",
    duration: null,
    title: "Social Media Cloud Extract",
    description: "Cloud extraction from Instagram account.",
    aiSummary: "Photo with weapon posted Oct 10. Metadata confirms.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-key-evidence", "tag-suspect", "tag-weapon"]
  },
  {
    id: "EV-2024-022",
    filename: "EV-2024-022_Toxicology_Report.pdf",
    type: "document",
    source: "lab",
    officer: {
      name: "Lab Tech J. Smith",
      badge: "LAB-04",
      avatar: "JS",
      color: "bg-purple-500",
      username: "j.smith"
    },
    timestamp: "12/01/2024 09:45:00 AM",
    duration: null,
    title: "Toxicology Report",
    description: "Blood panel results for suspect.",
    aiSummary: "Negative for narcotics. Alcohol level 0.00%.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-forensics", "tag-verified"]
  },
  {
    id: "EV-2025-002",
    filename: "EV-2025-002_Defense_Motion_to_Suppress.pdf",
    type: "document",
    source: "court",
    officer: {
      name: "Clerk of Court",
      badge: "CRT",
      avatar: "CC",
      color: "bg-slate-500",
      username: "clerk.court"
    },
    timestamp: "01/05/2025 02:00:00 PM",
    duration: null,
    title: "Defense Motion to Suppress",
    description: "Motion filed regarding initial stop legality.",
    aiSummary: "Hearing scheduled for Jan 20.",
    gps: "N/A",
    status: "processed",
    custodyEvents: 1,
    tags: ["tag-suspect"]
  }
];

// Audit log data for chain of custody tracking
interface AuditEntry {
  id: string;
  seqNo: number;
  capturedOn: string;
  username: string;
  activity: string;
  evidenceId: string; // Links audit entry to evidence item
}

export const auditLogData: AuditEntry[] = [
  { id: "1", seqNo: 1, capturedOn: "10/14/2024 02:30:15 PM", username: "Ofc. Sarah Ramirez", activity: "Created case #2025-1234567890", evidenceId: "" },
  { id: "2", seqNo: 2, capturedOn: "10/14/2024 02:32:15 PM", username: "Ofc. Sarah Ramirez", activity: "Uploaded body camera footage - EV-2024-001_Initial_Contact_at_Scene.mp4", evidenceId: "EV-2024-001" },
  { id: "3", seqNo: 3, capturedOn: "10/14/2024 02:30:00 PM", username: "Ofc. Sarah Ramirez", activity: "Uploaded dashcam footage - EV-2024-015_Dashcam_Front_Unit_492.mp4", evidenceId: "EV-2024-015" },
  { id: "4", seqNo: 4, capturedOn: "10/14/2024 02:30:00 PM", username: "Dispatch", activity: "Uploaded 911 call recording - EV-2024-002_911_Call_Recording.mp3", evidenceId: "EV-2024-002" },
  { id: "5", seqNo: 5, capturedOn: "10/14/2024 02:25:00 PM", username: "Det. Mike Chen", activity: "Uploaded CCTV footage - EV-2024-005_Shop_CCTV_External.mp4", evidenceId: "EV-2024-005" },
  { id: "6", seqNo: 6, capturedOn: "10/14/2024 02:35:00 PM", username: "Ofc. Sarah Ramirez", activity: "Uploaded evidence photo - EV-2024-006_Suspect_Vehicle_Plate.jpg", evidenceId: "EV-2024-006" },
  { id: "7", seqNo: 7, capturedOn: "10/14/2024 03:00:00 PM", username: "Det. Mike Chen", activity: "Uploaded scene photo - EV-2024-003_Evidence_Marker_1_Weapon.jpg", evidenceId: "EV-2024-003" },
  { id: "8", seqNo: 8, capturedOn: "10/14/2024 04:00:00 PM", username: "System", activity: "Generated automated transcription - EV-2024-004_Automated_Transcription_EV_2024_001.pdf", evidenceId: "EV-2024-004" },
  { id: "9", seqNo: 9, capturedOn: "10/14/2024 04:45:00 PM", username: "Sgt. David Ross", activity: "Uploaded suspect interview - EV-2024-007_Suspect_Interview_Field.mp4", evidenceId: "EV-2024-007" },
  { id: "10", seqNo: 10, capturedOn: "10/15/2024 08:30:00 AM", username: "Det. Mike Chen", activity: "Uploaded holding cell video - EV-2024-009_Holding_Cell_Video.mp4", evidenceId: "EV-2024-009" },
  { id: "11", seqNo: 11, capturedOn: "10/15/2024 02:00:00 PM", username: "System", activity: "Forensic report completed - EV-2024-008_Forensic_Report_Vehicle.pdf", evidenceId: "EV-2024-008" },
  { id: "12", seqNo: 12, capturedOn: "10/16/2024 10:00:00 AM", username: "Det. Mike Chen", activity: "Uploaded witness statement - EV-2024-010_Witness_Statement_John_Doe.mp3", evidenceId: "EV-2024-010" },
  { id: "13", seqNo: 13, capturedOn: "10/17/2024 01:00:00 PM", username: "Det. Mike Chen", activity: "Mobile extraction report completed - EV-2024-016_Mobile_Extraction_Report.pdf", evidenceId: "EV-2024-016" },
  { id: "14", seqNo: 14, capturedOn: "10/20/2024 04:00:00 PM", username: "Lab Tech J. Smith", activity: "Ballistics analysis completed - EV-2024-017_Ballistics_Analysis.pdf", evidenceId: "EV-2024-017" },
  { id: "15", seqNo: 15, capturedOn: "10/25/2024 03:30:00 PM", username: "System", activity: "Jail call recorded - EV-2024-018_Jail_Call_Recording.mp3", evidenceId: "EV-2024-018" },
  { id: "16", seqNo: 16, capturedOn: "11/01/2024 08:00:00 AM", username: "ADA Patricia Williams", activity: "Search warrant issued - EV-2024-011_Search_Warrant_Residence.pdf", evidenceId: "EV-2024-011" },
  { id: "17", seqNo: 17, capturedOn: "11/01/2024 09:15:00 AM", username: "Ofc. Sarah Ramirez", activity: "Search warrant executed - EV-2024-013_Search_Warrant_Execution.mp4", evidenceId: "EV-2024-013" },
  { id: "18", seqNo: 18, capturedOn: "11/01/2024 09:20:00 AM", username: "Ofc. Sarah Ramirez", activity: "Evidence collected - EV-2024-012_Evidence_Photo_Laptop.jpg", evidenceId: "EV-2024-012" },
  { id: "19", seqNo: 19, capturedOn: "11/05/2024 06:22:00 PM", username: "Det. Mike Chen", activity: "Ring doorbell footage obtained - EV-2024-019_Ring_Doorbell_Footage.mp4", evidenceId: "EV-2024-019" },
  { id: "20", seqNo: 20, capturedOn: "11/10/2024 03:00:00 PM", username: "ADA Patricia Williams", activity: "Bank records subpoena returned - EV-2024-020_Bank_Records_Return.pdf", evidenceId: "EV-2024-020" },
  { id: "21", seqNo: 21, capturedOn: "11/20/2024 10:00:00 AM", username: "Det. Mike Chen", activity: "Social media extraction completed - EV-2024-021_Social_Media_Cloud_Extract.pdf", evidenceId: "EV-2024-021" },
  { id: "22", seqNo: 22, capturedOn: "12/01/2024 09:30:00 AM", username: "Lab Tech J. Smith", activity: "Toxicology report completed - EV-2024-022_Toxicology_Report.pdf", evidenceId: "EV-2024-022" },
  { id: "23", seqNo: 23, capturedOn: "12/15/2024 11:00:00 AM", username: "System", activity: "DNA lab report completed - EV-2024-014_Lab_Report_DNA.pdf", evidenceId: "EV-2024-014" },
  { id: "24", seqNo: 24, capturedOn: "01/05/2025 02:00:00 PM", username: "Clerk of Court", activity: "Defense motion filed - EV-2025-002_Defense_Motion_to_Suppress.pdf", evidenceId: "EV-2025-002" },
  { id: "25", seqNo: 25, capturedOn: "01/10/2025 02:00:00 PM", username: "Det. Mike Chen", activity: "Court transport video uploaded - EV-2025-001_Court_Transport_Video.mp4", evidenceId: "EV-2025-001" },
  { id: "26", seqNo: 26, capturedOn: "10/14/2024 02:33:00 PM", username: "System", activity: "Hash verification completed for EV-2024-001", evidenceId: "EV-2024-001" },
  { id: "27", seqNo: 27, capturedOn: "10/14/2024 03:45:22 PM", username: "System", activity: "EV-2024-001 uploaded to cloud storage via Docking Station #4", evidenceId: "EV-2024-001" },
  { id: "28", seqNo: 28, capturedOn: "10/15/2024 09:15:00 AM", username: "Det. Mike Chen", activity: "Viewed EV-2024-001_Initial_Contact_at_Scene.mp4", evidenceId: "EV-2024-001" },
  { id: "29", seqNo: 29, capturedOn: "10/16/2024 11:00:00 AM", username: "Sgt. David Ross", activity: "Chain of custody verified for EV-2024-001", evidenceId: "EV-2024-001" },
  { id: "30", seqNo: 30, capturedOn: "10/20/2024 02:00:00 PM", username: "ADA Patricia Williams", activity: "Accessed EV-2024-001 for case review", evidenceId: "EV-2024-001" },
  { id: "31", seqNo: 31, capturedOn: "10/14/2024 02:31:00 PM", username: "System", activity: "Hash verification completed for EV-2024-002", evidenceId: "EV-2024-002" },
  { id: "32", seqNo: 32, capturedOn: "10/14/2024 02:45:00 PM", username: "Det. Mike Chen", activity: "Reviewed EV-2024-002_911_Call_Recording.mp3", evidenceId: "EV-2024-002" },
  { id: "33", seqNo: 33, capturedOn: "10/14/2024 03:05:00 PM", username: "System", activity: "Hash verification completed for EV-2024-005", evidenceId: "EV-2024-005" },
  { id: "34", seqNo: 34, capturedOn: "10/15/2024 10:00:00 AM", username: "Det. Mike Chen", activity: "Analyzed EV-2024-005_Shop_CCTV_External.mp4", evidenceId: "EV-2024-005" },
  { id: "35", seqNo: 35, capturedOn: "10/14/2024 02:36:00 PM", username: "System", activity: "Hash verification completed for EV-2024-006", evidenceId: "EV-2024-006" },
  { id: "36", seqNo: 36, capturedOn: "10/15/2024 08:00:00 AM", username: "Det. Mike Chen", activity: "Enhanced EV-2024-006_Suspect_Vehicle_Plate.jpg for plate number", evidenceId: "EV-2024-006" },
];

export const TimelineItem = ({ item, zoomLevel, expanded, onToggle, refNumber, relatedRefNumber, onJumpTo, isHighlighted, onHighlight, isWireframe, onNavigateToFiles, onOpenAssetOverlay, showAIInsights = false, showImmutableRecord = true, isFocused = false, allItems, titleDisplayMode = "title", showTags = true }: { item: any, zoomLevel: number, expanded: boolean, onToggle: () => void, refNumber?: number, relatedRefNumber?: number, onJumpTo?: (id: string) => void, isHighlighted?: boolean, onHighlight?: () => void, isWireframe: boolean, onNavigateToFiles?: (evidenceId: string) => void, onOpenAssetOverlay?: (evidenceId: string) => void, showAIInsights?: boolean, showImmutableRecord?: boolean, isFocused?: boolean, allItems?: any[], titleDisplayMode?: "title" | "filename", showTags?: boolean }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="size-4" />;
      case "audio": return <Mic className="size-4" />;
      case "photo": return <Camera className="size-4" />;
      case "document": return <FileText className="size-4" />;
      default: return <FileText className="size-4" />;
    }
  };

  // Density Levels based on zoom
  const isCompact = zoomLevel < 30;
  const isStandard = zoomLevel >= 30 && zoomLevel < 60;
  const isHighDetail = zoomLevel >= 60 && zoomLevel < 90;
  const isFullyExpanded = zoomLevel >= 90;

  // Determine if expanded content should be shown (either user toggled OR zoom level forces it)
  const showExpandedContent = expanded || isFullyExpanded;

  if (['share', 'log'].includes(item.type)) {
    return (
      <div
        className="relative pl-8 transition-all duration-500 ease-in-out mb-2 group/item"
        id={`timeline-item-${item.id}`}
        data-item-id={item.id}
      >
         <div className="absolute left-[11px] top-0 bottom-[-16px] w-px bg-slate-200 group-last/item:bg-transparent" />
         <div className="absolute left-[7px] top-2 size-2.5 rounded-full border-2 border-white bg-slate-300 z-10" />

         <div className="flex items-center gap-2 py-0.5 min-h-[24px]">
             <span className="text-xs text-slate-500 flex items-center gap-1">
               <Avatar className="size-4">
                 <AvatarImage src={`/placeholder.svg?text=${item.officer.avatar}`} />
                 <AvatarFallback className={`text-[6px] ${item.officer.color} text-white`}>{item.officer.avatar}</AvatarFallback>
               </Avatar>
               <span className="font-semibold text-slate-700">{item.officer.name}</span>
               <span>{item.description}</span>
             </span>

             {relatedRefNumber && onJumpTo && (
               <button
                  onClick={(e) => {
                     e.stopPropagation();
                     onJumpTo(item.relatedId);
                  }}
                  className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-1.5 rounded-sm cursor-pointer transition-colors"
               >
                  Ref #{relatedRefNumber}
               </button>
             )}

             <span className="text-[10px] text-slate-400 ml-auto">{item.timestamp.split(' ')[3] || item.timestamp}</span>
         </div>
      </div>
    );
  }

  return (
    <div
      className="relative pl-8 transition-all duration-500 ease-in-out mb-4 group/item"
      id={`timeline-item-${item.id}`}
      data-item-id={item.id}
    >
      {/* Timeline Line */}
      <div
        className="absolute left-[11px] top-8 bottom-[-16px] w-px bg-slate-200 transition-all duration-500 group-last/item:hidden"
      />

      {/* Timeline Dot */}
      <div className={`absolute left-0 top-1 size-6 border-2 flex items-center justify-center text-[10px] z-10 ${isWireframe ? 'rounded-none border-black bg-white text-black' : `rounded-full border-white shadow-sm ${item.officer.color} text-white`}`}>
        {getIcon(item.type)}
      </div>

      {/* Reference Number */}
      {refNumber && (
        <div className="absolute left-0 top-8 w-6 flex justify-center z-20">
          <span className="text-[10px] font-bold text-slate-500 bg-white px-0.5 leading-none">{refNumber}</span>
        </div>
      )}

      <Card className={`relative transition-all duration-200 ${isFocused ? 'bg-blue-50 border-2 border-blue-500' : ''} ${isWireframe ? '' : `${showExpandedContent ? 'ring-2 ring-primary/5 ring-offset-2 shadow-md' : 'hover:border-slate-300 hover:shadow-sm'} ${isHighlighted ? 'border-amber-300 bg-amber-50/30 shadow-sm' : ''}`}`}>
        <div
          className={`cursor-pointer ${isCompact ? 'p-3' : 'p-4'}`}
          onClick={onToggle}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3 items-center flex-1 min-w-0">
              <div className={`relative aspect-video bg-slate-50 rounded-sm overflow-hidden border border-slate-200 flex items-center justify-center flex-shrink-0 ${
                isCompact ? "h-6 w-11" : "h-10 w-[72px]"
              }`}>
                <div className={`absolute inset-0 opacity-10 ${item.officer.color}`} />
                {item.type === 'video' ? (
                   <Video className={`text-slate-500 ${isCompact ? "size-3" : "size-4"}`} />
                ) : item.type === 'audio' ? (
                   <Mic className={`text-slate-500 ${isCompact ? "size-3" : "size-4"}`} />
                ) : item.type === 'photo' ? (
                   <Camera className={`text-slate-500 ${isCompact ? "size-3" : "size-4"}`} />
                ) : (
                   <FileText className={`text-slate-500 ${isCompact ? "size-3" : "size-4"}`} />
                )}

                {/* Processing Badge - positioned over thumbnail */}
                {item.status === "analyzing" && !isCompact && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-1">
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 text-amber-600 border-amber-200 bg-amber-50 flex-shrink-0">
                      Processing
                    </Badge>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                   <div className="flex items-center gap-2 min-w-0 pr-2">
                      <span
                        className={`font-semibold text-slate-900 text-sm truncate ${titleDisplayMode === "filename" ? "cursor-pointer hover:text-slate-700 transition-colors" : ""}`}
                        onClick={titleDisplayMode === "filename" ? (e) => {
                          e.stopPropagation();
                          if (onOpenAssetOverlay) {
                            onOpenAssetOverlay(item.id);
                          }
                        } : undefined}
                        title={titleDisplayMode === "filename" ? "Open asset details" : undefined}
                      >
                        {titleDisplayMode === "filename" ? (item.filename || item.id) : item.title}
                      </span>

                      {/* Grouped Assets Badge - next to title */}
                      {item.relatedAssets && item.relatedAssets.length > 0 && !isCompact && (
                        <Badge variant="outline" className="text-[10px] h-5 px-1.5 text-blue-600 border-blue-200 bg-blue-50 flex items-center gap-0.5 flex-shrink-0">
                          <Link2 className="size-3" />
                          {item.relatedAssets.length}
                        </Badge>
                      )}
                   </div>
                   <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0 text-[14px]">{item.timestamp}</span>
                </div>

                {/* Compact View: Single line metadata */}
                {isCompact && (
                   <div className="text-xs text-slate-500 flex items-center gap-2 truncate">
                      <FolderTree
                        className="size-3.5 text-slate-500 hover:text-slate-700 hover:bg-[#f5f5f5] cursor-pointer flex-shrink-0 transition-colors p-0.5 rounded-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Navigate to Files tab and highlight the file
                          if (onNavigateToFiles) {
                            onNavigateToFiles(item.id);
                          }
                        }}
                        title="View in Files"
                      />
                      {titleDisplayMode === "title" && (
                        <Badge
                          variant="secondary"
                          className="text-[10px] h-5 px-1.5 font-normal flex-shrink-0 cursor-pointer hover:bg-slate-200 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Open full asset details overlay
                            if (onOpenAssetOverlay) {
                              onOpenAssetOverlay(item.id);
                            }
                          }}
                          title="Open asset details"
                        >
                          {item.filename || item.id}
                        </Badge>
                      )}
                      {showTags && item.tags && item.tags.length > 0 && (
                        <>
                          {item.tags.slice(0, 2).map((tagId: string) => (
                            <TagBadge key={tagId} tagId={tagId} size="sm" />
                          ))}
                          {item.tags.length > 2 && (
                            <span className="text-[10px]">+{item.tags.length - 2}</span>
                          )}
                        </>
                      )}
                      <span className="truncate">{item.owner ? item.owner : item.officer.name}</span>
                   </div>
                )}

                {/* Standard/High View: Full metadata row */}
                {!isCompact && (
                  <div className="text-xs text-slate-500 flex items-center gap-2 truncate">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <FolderTree
                          className="size-5 text-slate-500 hover:text-slate-700 hover:bg-[#f5f5f5] cursor-pointer flex-shrink-0 transition-colors p-0.5 rounded-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Navigate to Files tab and highlight the file
                            if (onNavigateToFiles) {
                              onNavigateToFiles(item.id);
                            }
                          }}
                        />
                      </TooltipTrigger>
                      <TooltipContent side="bottom">
                        <p>View in Files</p>
                      </TooltipContent>
                    </Tooltip>
                    {titleDisplayMode === "title" && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] h-5 px-1.5 font-normal flex-shrink-0 cursor-pointer hover:bg-slate-200 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Open full asset details overlay
                          if (onOpenAssetOverlay) {
                            onOpenAssetOverlay(item.id);
                          }
                        }}
                        title="Open asset details"
                      >
                        {item.filename || item.id}
                      </Badge>
                    )}
                    {showTags && item.tags && item.tags.length > 0 && (
                      <>
                        {item.tags.slice(0, 2).map((tagId: string) => (
                          <TagBadge key={tagId} tagId={tagId} size="sm" />
                        ))}
                        {item.tags.length > 2 && (
                          <span className="text-[10px]">+{item.tags.length - 2}</span>
                        )}
                      </>
                    )}
                    {item.duration && (
                      <>
                        <span>•</span>
                        <span className="font-mono">{item.duration}</span>
                      </>
                    )}
                    {item.owner ? (
                       <span className="flex items-center gap-1">
                         <span className="font-medium text-slate-700">{item.owner}</span>
                         <span className="text-slate-400 font-normal">via {item.officer.name}</span>
                       </span>
                    ) : (
                       <span className="ml-auto">{item.officer.name} {item.officer.username && `(${item.officer.username})`}</span>
                    )}

                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center self-center">
               <DropdownMenu>
                 <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600 flex-shrink-0">
                         <MoreVertical className="size-4" />
                       </Button>
                 </DropdownMenuTrigger>
                 <DropdownMenuContent align="end">
                   <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onHighlight?.(); }}>
                     <Star className={`mr-2 size-4 ${isHighlighted ? 'fill-amber-400 text-amber-400' : ''}`} />
                     {isHighlighted ? 'Remove Highlight' : 'Highlight'}
                   </DropdownMenuItem>
                   <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                     <Download className="mr-2 size-4" />
                     Download asset
                   </DropdownMenuItem>
                   <DropdownMenuSeparator />
                   <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                     <Trash2 className="mr-2 size-4" />
                     Delete
                   </DropdownMenuItem>
                 </DropdownMenuContent>
               </DropdownMenu>
            </div>
          </div>

          {/* Description - Hidden in Compact */}
          {!isCompact && (
            <div className="mt-3 pl-[84px] pt-[0px] pr-[0px] pb-[0px]">
              <p className="text-sm text-slate-600 line-clamp-2">{item.description}</p>

              {/* High Detail: Show inline preview even when collapsed (but not fully expanded yet) */}
              {isHighDetail && item.type === 'video' && !showExpandedContent && (
                 <div className="mt-3 aspect-video bg-slate-100 rounded-md overflow-hidden relative group">
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/20 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Play className="size-8 text-white opacity-80 drop-shadow-lg" />
                    </div>
                    <img
                      src="https://images.unsplash.com/photo-1576424866480-1cb786547361?auto=format&fit=crop&w=500&q=60"
                      className="w-full h-full object-cover mix-blend-multiply opacity-50"
                      alt="Preview"
                    />
                 </div>
              )}


            </div>
          )}
        </div>

        {/* Expanded Content (Tabs) - Render if showExpandedContent is true */}
        {showExpandedContent && (
          <>

            <div className="p-[16px] px-[16px] py-[0px] mt-[-8px]">
              <Tabs defaultValue="preview">
                <TabsList className="grid w-full grid-cols-4 mb-4">
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="metadata">Metadata & GPS</TabsTrigger>
                  <TabsTrigger value="transcript" disabled={!['video', 'audio'].includes(item.type)}>Transcript</TabsTrigger>
                  <TabsTrigger value="chain">Audit Trail</TabsTrigger>
                </TabsList>

                <TabsContent value="preview" className="mt-0 space-y-4">
                  <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center relative group overflow-hidden">
                    {item.type === 'video' ? (
                      <>
                         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576424866480-1cb786547361?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-50" />
                         <Button size="icon" className="rounded-full size-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm z-10 border-2 border-white/50">
                           <Play className="size-5 fill-white text-white ml-1" />
                         </Button>

                         {/* Scrub bar */}
                         <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                            <div className="flex items-center justify-between text-white/80 text-xs mb-2">
                              <span>00:14</span>
                              <span>{item.duration}</span>
                            </div>
                            <div className="h-1 bg-white/30 rounded-full overflow-hidden cursor-pointer">
                              <div className="h-full bg-indigo-500 w-[14%]" />
                            </div>
                         </div>
                      </>
                    ) : item.type === 'photo' ? (
                       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599666645780-13e515697606?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center" />
                    ) : (
                      <FileText className="size-12 text-slate-600" />
                    )}
                  </div>

                  {showAIInsights && (
                    <div className="bg-indigo-50 p-3 rounded-md border border-indigo-100">
                      <div className="flex items-center gap-2 text-indigo-700 font-medium text-sm mb-1">
                        <Activity className="size-4" />
                        AI Insight
                      </div>
                      <p className="text-sm text-indigo-900">{item.aiSummary}</p>
                    </div>
                  )}

                  {/* Grouped Assets Section */}
                  {item.relatedAssets && item.relatedAssets.length > 0 && (
                    <div className="border-t pt-4">
                      <div className="flex items-center gap-2 text-slate-700 font-medium text-sm mb-3">
                        <Link2 className="size-4" />
                        Grouped Assets ({item.relatedAssets.length})
                      </div>
                      <div className="space-y-2">
                        {item.relatedAssets.map((relatedId) => {
                          const relatedItem = allItems?.find((i: any) => i.id === relatedId);
                          if (!relatedItem) return null;

                          return (
                            <div
                              key={relatedId}
                              className="flex items-center gap-3 p-2 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onJumpTo) {
                                  onJumpTo(relatedId);
                                }
                              }}
                            >
                              <div className="relative aspect-video h-8 w-14 bg-slate-50 rounded-sm overflow-hidden border border-slate-200 flex items-center justify-center flex-shrink-0">
                                <div className={`absolute inset-0 opacity-10 ${relatedItem.officer.color}`} />
                                {relatedItem.type === 'video' ? (
                                  <Video className="text-slate-500 size-3" />
                                ) : relatedItem.type === 'audio' ? (
                                  <Mic className="text-slate-500 size-3" />
                                ) : relatedItem.type === 'photo' ? (
                                  <Camera className="text-slate-500 size-3" />
                                ) : (
                                  <FileText className="text-slate-500 size-3" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-slate-900 truncate">{relatedItem.title}</div>
                                <div className="text-xs text-slate-500">{relatedItem.timestamp}</div>
                              </div>
                              <ExternalLink className="size-4 text-slate-400 flex-shrink-0" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="metadata" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500">Device Source</span>
                      <div className="text-sm font-medium flex items-center gap-2">
                        {item.source === 'body_cam' && <Video className="size-3" />}
                        {item.source === 'body_cam' ? 'Axon Body 3' : item.source}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500">Hash (SHA-256)</span>
                      <div className="text-sm font-mono truncate" title={item.hash}>
                        {item.hash?.substring(0, 16)}...
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500">GPS Coordinates</span>
                      <div className="text-sm font-mono flex items-center gap-1 text-blue-600 cursor-pointer hover:underline">
                        <MapPin className="size-3" />
                        {item.gps}
                      </div>
                    </div>
                     <div className="space-y-1">
                      <span className="text-xs text-slate-500">Location Address</span>
                      <div className="text-sm font-medium">{item.address || "N/A"}</div>
                    </div>
                  </div>

                  {item.gps !== "N/A" && (
                    <div className="h-40 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-slate-400 text-sm">
                      <MapPin className="size-4 mr-2" /> Map Preview Placeholder
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="transcript" className="space-y-4">
                   <div className="border rounded-md p-4 bg-slate-50 text-sm font-mono space-y-3 h-[200px] overflow-y-auto">
                      <p><span className="text-slate-400">[00:00]</span> <span className="font-bold text-blue-700">Ofc. Ramirez:</span> Dispatch, show me 10-23 at the 400 block.</p>
                      <p><span className="text-slate-400">[00:05]</span> <span className="font-bold text-slate-700">Subject:</span> Why are you stopping me?</p>
                      <p><span className="text-slate-400">[00:14]</span> <span className="bg-yellow-100 font-bold text-blue-700">Ofc. Ramirez:</span> Keep your hands where I can see them! Drop it!</p>
                      <p><span className="text-slate-400">[00:20]</span> <span className="italic text-slate-500">(Metallic clatter sound detected)</span></p>
                   </div>
                </TabsContent>

                <TabsContent value="chain" className="space-y-4">
                   <div className="space-y-4">
                      <div className={`border rounded-lg overflow-hidden ${isWireframe ? 'border-2 border-black rounded-none' : ''}`}>
                        <ScrollArea className="h-[300px]">
                          <Table>
                            <TableHeader>
                              <TableRow className={isWireframe ? 'border-b-2 border-black' : ''}>
                                <TableHead className={`w-[80px] ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                  Seq. No
                                </TableHead>
                                <TableHead className={isWireframe ? 'font-mono border-r-2 border-black' : ''}>
                                  Captured On
                                </TableHead>
                                <TableHead className={isWireframe ? 'font-mono border-r-2 border-black' : ''}>
                                  Username
                                </TableHead>
                                <TableHead className={isWireframe ? 'font-mono' : ''}>
                                  Activity
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {auditLogData
                                .filter(entry => entry.evidenceId === item.id)
                                .map((entry) => (
                                  <TableRow
                                    key={entry.id}
                                    className={isWireframe ? 'border-b-2 border-black' : ''}
                                  >
                                    <TableCell className={`text-xs ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                      {entry.seqNo}
                                    </TableCell>
                                    <TableCell className={`text-xs ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                      {entry.capturedOn}
                                    </TableCell>
                                    <TableCell className={`text-xs ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                      {entry.username}
                                    </TableCell>
                                    <TableCell className={`text-xs ${isWireframe ? 'font-mono' : ''}`}>
                                      {entry.activity}
                                    </TableCell>
                                  </TableRow>
                                ))}
                            </TableBody>
                          </Table>
                        </ScrollArea>
                      </div>
                   </div>

                   <Button variant="outline" size="sm" className="gap-2 px-6">
                      <Download className="size-3" /> Download Audit Trail
                   </Button>
                </TabsContent>
              </Tabs>
            </div>
            <div className="bg-slate-50 p-3 border-t flex items-center justify-between">
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="text-xs gap-1 h-7">
                  <Share2 className="size-3" /> Share
                </Button>
                <Button variant="ghost" size="sm" className="text-xs gap-1 h-7">
                  <FlagToggle redacted={item.redactions > 0} />
                </Button>
              </div>
              {showImmutableRecord && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Shield className="size-3 text-emerald-500" />
                  <span>Immutable Record</span>
                </div>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

const FlagToggle = ({ redacted }: { redacted: boolean }) => (
  redacted ? (
    <span className="flex items-center gap-1 text-amber-600">
      <Eye className="size-3" /> Redacted
    </span>
  ) : (
    <span className="flex items-center gap-1 text-slate-500">
      <Eye className="size-3" /> Redact
    </span>
  )
);

export function CaseTimelineEvidence({ isWireframe, highlightedItems, onToggleHighlight, focusedEvidenceId, onNavigateToFiles, onOpenAssetOverlay, showAIInsights = false, showImmutableRecord = true, titleDisplayMode = "title", showTags = true }: {
  isWireframe: boolean,
  highlightedItems?: Set<string>,
  onToggleHighlight?: (id: string) => void,
  focusedEvidenceId?: string | null,
  onNavigateToFiles?: (evidenceId: string) => void,
  onOpenAssetOverlay?: (evidenceId: string) => void,
  showAIInsights?: boolean,
  showImmutableRecord?: boolean,
  titleDisplayMode?: "title" | "filename",
  showTags?: boolean
}) {
  const [items, setItems] = useState(() => evidenceItemsRaw.map(i => ({ ...i, isHighlighted: highlightedItems?.has(i.id) || false })));
  const [filterType, setFilterType] = useState<string>('all');
  const [date, setDate] = useState<{ from?: Date; to?: Date } | undefined>();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState([40]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Sync items with highlightedItems prop
  useEffect(() => {
    if (highlightedItems) {
      setItems(prev => prev.map(item => ({
        ...item,
        isHighlighted: highlightedItems.has(item.id)
      })));
    }
  }, [highlightedItems]);

  // Scroll to focused evidence when it changes
  useEffect(() => {
    if (focusedEvidenceId) {
      const element = document.getElementById(`timeline-item-${focusedEvidenceId}`);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [focusedEvidenceId]);

  const toggleHighlight = useCallback((id: string) => {
    if (onToggleHighlight) {
      onToggleHighlight(id);
    } else {
      setItems(prev => prev.map(item =>
        item.id === id ? { ...item, isHighlighted: !item.isHighlighted } : item
      ));
    }
  }, [onToggleHighlight]);

  // Sort and Process Data (All Items)
  const allSortedItems = useMemo(() => {
    return [...items]
      .map(item => ({
        ...item,
        dateObj: new Date(item.timestamp)
      }))
      .sort((a, b) => {
        const timeA = a.dateObj.getTime();
        const timeB = b.dateObj.getTime();
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      });
  }, [items, sortOrder]);

  // Filtered Items for Display
  const processedItems = useMemo(() => {
     return allSortedItems.filter(item => {
        if (filterType === 'highlighted') return item.isHighlighted;
        if (filterType === 'video') return item.type === 'video';
        if (filterType === 'photo') return item.type === 'photo';
        if (filterType === 'document') return item.type === 'document';
        return true;
     });
  }, [allSortedItems, filterType]);

  // Calculate timeline range (fixed min/max regardless of sort)
  const { startTime, endTime, totalDuration } = useMemo(() => {
    if (evidenceItemsRaw.length === 0) return { startTime: 0, endTime: 0, totalDuration: 1 };

    const times = evidenceItemsRaw.map(i => new Date(i.timestamp).getTime());
    const min = Math.min(...times);
    const max = Math.max(...times);

    return {
      startTime: min,
      endTime: max,
      totalDuration: Math.max(max - min, 1)
    };
  }, []);

  // Generate time ticks for the mini map
  const timeTicks = useMemo(() => {
    if (!processedItems.length) return [];

    // Dynamic interval calculation based on total duration
    const targetTicks = 12; // Aim for ~12 ticks
    const rawIntervalMs = totalDuration / targetTicks;

    // Defined intervals in ms
    const intervals = [
      1 * 60 * 1000,       // 1 min
      5 * 60 * 1000,       // 5 mins
      15 * 60 * 1000,      // 15 mins
      30 * 60 * 1000,      // 30 mins
      60 * 60 * 1000,      // 1 hour
      4 * 60 * 60 * 1000,  // 4 hours
      12 * 60 * 60 * 1000, // 12 hours
      24 * 60 * 60 * 1000, // 1 day
      7 * 24 * 60 * 60 * 1000, // 1 week
      30 * 24 * 60 * 60 * 1000 // ~1 month
    ];

    // Find the closest interval that isn't smaller than rawIntervalMs
    const intervalMs = intervals.find(i => i >= rawIntervalMs) || intervals[intervals.length - 1];

    const ticks = [];

    // Start at the earliest event time
    let current = Math.ceil(startTime / intervalMs) * intervalMs;
    // End at the latest event time
    const endLimit = Math.floor(endTime / intervalMs) * intervalMs;

    // Always include the first event time
    ticks.push(new Date(startTime));

    while (current < endTime) {
      if (current > startTime && current < endTime) {
        ticks.push(new Date(current));
      }
      current += intervalMs;
    }

    // Always include the last event time
    ticks.push(new Date(endTime));

    return ticks;
  }, [startTime, endTime, totalDuration, processedItems.length]);

  // Helper to calculate position percentage based on sort order
  const getPositionPercent = useCallback((time: number) => {
     let ratio;
     if (sortOrder === 'asc') {
        ratio = (time - startTime) / totalDuration;
     } else {
        ratio = (endTime - time) / totalDuration;
     }
     return ratio * 0.8 + 0.1; // 10% padding top/bottom
  }, [sortOrder, startTime, endTime, totalDuration]);

  // Group items that are visually close on the mini-map
  const clusteredDots = useMemo(() => {
    if (!processedItems.length) return [];

    const groups = [];
    let currentGroup: { items: typeof processedItems, percent: number } | null = null;
    const THRESHOLD = 0.025; // 2.5% visual threshold

    processedItems.forEach((item) => {
       const percent = getPositionPercent(item.dateObj.getTime());

       if (!currentGroup) {
         currentGroup = { items: [item], percent };
         return;
       }

       // Since processedItems are sorted by position (top to bottom), we just check distance to current group start
       if (Math.abs(percent - currentGroup.percent) < THRESHOLD) {
         currentGroup.items.push(item);
       } else {
         groups.push(currentGroup);
         currentGroup = { items: [item], percent };
       }
    });

    if (currentGroup) groups.push(currentGroup);
    return groups;
  }, [processedItems, getPositionPercent]);

  // Helper to scroll to item
  const scrollToItem = (id: string) => {
    const element = document.getElementById(`timeline-item-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setExpandedId(id);
      setActiveId(id);
    }
  };

  // Intersection Observer for Scroll Spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Get the item ID from data attribute or id
            const id = entry.target.getAttribute('data-item-id');
            if (id) setActiveId(id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px", // Active area is the center 20% of viewport
        threshold: 0
      }
    );

    processedItems.forEach(item => {
      const el = document.getElementById(`timeline-item-${item.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [processedItems]);

  // Calculate media reference numbers (1-based index for media items, sorted by date)
  const mediaIndices = useMemo(() => {
     const indices = new Map();
     let count = 0;
     // Ensure we count from oldest to newest regardless of current view sort
     const sortedByDate = [...allSortedItems].sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

     sortedByDate.forEach(item => {
        // Exclude generated service records (like Automated Transcription) which don't represent primary assets
        if (item.status !== 'generated' && !['share', 'log'].includes(item.type)) {
           count++;
           indices.set(item.id, count);
        }
     });
     return indices;
  }, [allSortedItems]);

  return (
    <TooltipProvider>
      <div className="flex flex-col h-full overflow-hidden">
        {/* Toolbar */}
        <div className={`flex items-center justify-between mb-6 bg-white p-2 border shrink-0 ${isWireframe ? 'rounded-none' : 'rounded-lg shadow-sm'}`}>
          <div className="flex items-center gap-4 p-[0px]">
            <div className="flex items-center gap-2">
               <span className="text-xs font-medium text-slate-500 uppercase tracking-wider mr-2">Card Zoom</span>
               <Slider
                  value={zoomLevel}
                  onValueChange={setZoomLevel}
                  max={100}
                  step={1}
                  className="w-32"
               />
            </div>
            <Separator orientation="vertical" className="h-6" />
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-slate-500 hover:text-slate-900"
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
            >
              {sortOrder === 'asc' ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Popover>
              <PopoverTrigger asChild>
                <div>
                  <CalendarField date={date} />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <Separator orientation="vertical" className="h-6" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="h-[30px] gap-2 border border-[#828488] bg-transparent text-[#141217] rounded-[2px] hover:bg-[#f2f2f2] hover:text-[#333333] mx-2">
                   <Filter className="size-3.5" />
                   {
                      {
                        all: "All Types",
                        video: "Videos",
                        audioonly: "AudioOnly",
                        photo: "Images",
                        audio: "Audio",
                        document: "Documents",
                        other: "Other",
                        notes: "Notes",
                        sharing: "Sharing",
                        evidencerequest: "Evidence Request",
                        statusupdate: "Status Update",
                        highlighted: "Highlights"
                      }[filterType] || "All Types"
                   }
                   <ChevronDown className="size-3.5 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => setFilterType("all")}>
                   All Types
                   {filterType === "all" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterType("video")}>
                   <Video className="mr-2 size-4" />
                   Videos
                   {filterType === "video" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("audioonly")}>
                   <Mic className="mr-2 size-4" />
                   AudioOnly
                   {filterType === "audioonly" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("photo")}>
                   <Camera className="mr-2 size-4" />
                   Images
                   {filterType === "photo" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("audio")}>
                   <Mic className="mr-2 size-4" />
                   Audio
                   {filterType === "audio" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("document")}>
                   <FileText className="mr-2 size-4" />
                   Documents
                   {filterType === "document" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("other")}>
                   <FileText className="mr-2 size-4" />
                   Other
                   {filterType === "other" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterType("notes")}>
                   <FileText className="mr-2 size-4" />
                   Notes
                   {filterType === "notes" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("sharing")}>
                   <Share2 className="mr-2 size-4" />
                   Sharing
                   {filterType === "sharing" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("evidencerequest")}>
                   <FileText className="mr-2 size-4" />
                   Evidence Request
                   {filterType === "evidencerequest" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterType("statusupdate")}>
                   <Activity className="mr-2 size-4" />
                   Status Update
                   {filterType === "statusupdate" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterType("highlighted")}>
                   <Star className="mr-2 size-4 text-amber-500" />
                   Highlights
                   {filterType === "highlighted" && <Check className="ml-auto size-4" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-2">
            <SearchField placeholder="Search transcripts, tags, officers..." />
          </div>
        </div>

        {/* Floating Action Buttons */}
        <div className="flex justify-between items-center mb-[16px] mt-[0px] mr-[0px] ml-[373px] shrink-0">
          <p className="text-sm text-slate-500">Armed Robbery • 400 Market St • Oct 14, 2024</p>
          <div className="flex gap-8">
            <Button size="sm" className="h-8 gap-2 border border-[#828488] bg-transparent text-[#141217] rounded-[2px] hover:bg-[#f2f2f2] hover:text-[#333333]">
              <FileText className="size-3" /> Add Note
            </Button>
            <Button size="sm" className="h-8 gap-2 border border-[#828488] bg-transparent text-[#141217] rounded-[2px] hover:bg-[#f2f2f2] hover:text-[#333333]">
              <ExternalLink className="size-3" /> View Evidence
            </Button>
          </div>
        </div>

        <div className="flex gap-0 flex-1 overflow-hidden px-[128px] py-[0px] pt-[0px] pr-[0px] pb-[0px] pl-[80px]">
          {/* Left Sidebar: Mini Map / Navigation */}
          <div className="w-36 flex flex-col items-center pt-2 border-r border-slate-100 hidden md:flex relative bg-slate-50/30 shrink-0 overflow-y-auto">
             <div className="relative flex-1 w-full">
                {/* Mini Timeline Track */}
                <div className="absolute top-0 bottom-4 left-1/2 -translate-x-1/2 w-px bg-slate-200" />

              {/* Time Ticks */}
                {timeTicks.map((tick, i) => {
                   const percent = getPositionPercent(tick.getTime());
                   // Determine label format based on interval magnitude
                   const totalDays = totalDuration / (1000 * 60 * 60 * 24);
                   let datePart = "";
                   let yearPart = "";

                   if (totalDays < 1) {
                      datePart = tick.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
                   } else if (totalDays < 7) {
                      datePart = tick.toLocaleDateString([], { weekday: 'short', hour: 'numeric' });
                   } else {
                      datePart = tick.toLocaleDateString([], { month: 'short', day: 'numeric' });
                      yearPart = tick.getFullYear().toString();
                   }

                   return (
                      <div
                        key={i}
                        className="absolute left-0 w-full flex items-center justify-end pr-[48%]"
                        style={{ top: `${percent * 100}%` }}
                      >
                         <div className="flex flex-col items-end leading-none mr-6">
                            <span className="text-[9px] font-mono text-slate-500 whitespace-nowrap font-semibold">{datePart}</span>
                            {yearPart && <span className="text-[8px] font-mono text-slate-400 whitespace-nowrap">{yearPart}</span>}
                         </div>
                         <div className="w-1.5 h-px bg-slate-300" />
                      </div>
                   );
                })}

                {/* Evidence Dots with Clustering */}
                {clusteredDots.map((group, i) => {
                   const isCluster = group.items.length > 1;
                   const hasActive = group.items.some(item => item.id === activeId);
                   const percent = group.percent;

                   return (
                      <Tooltip key={i} delayDuration={0}>
                         <TooltipTrigger asChild>
                            <button
                               onClick={() => scrollToItem(group.items[0].id)}
                               className={`absolute left-1/2 -translate-x-1/2 transition-all duration-300 z-10 flex items-center justify-center
                                  ${isWireframe
                                    ? 'rounded-none border-black bg-white'
                                    : 'rounded-full shadow-sm'}
                                  ${hasActive && !isWireframe ? 'ring-4 ring-indigo-100 scale-110' : 'hover:scale-110'}
                                  ${isCluster
                                    ? `${isWireframe ? 'border-2 border-black text-black' : `bg-white border-2 ${hasActive ? 'border-indigo-600 text-indigo-600' : 'border-slate-400 text-slate-600'}`} w-5 h-5`
                                    : `border-2 ${isWireframe ? 'border-black bg-white w-2.5 h-2.5' : `border-white ${hasActive ? group.items[0].officer.color + ' w-4 h-4' : 'bg-slate-400 w-2.5 h-2.5'}`}`
                                  }
                               `}
                               style={{ top: `${percent * 100}%` }}
                            >
                               {isCluster && (
                                 <span className="text-[9px] font-bold leading-none">{group.items.length}</span>
                               )}
                            </button>
                         </TooltipTrigger>
                         <TooltipContent side="right" sideOffset={5} className={`p-0 min-w-[220px] z-50 ${isWireframe ? 'bg-white border-2 border-black text-black rounded-none shadow-none' : 'bg-slate-950 border-slate-800 text-slate-50 shadow-xl'}`}>
                            {isCluster ? (
                               <div className="flex flex-col max-h-[320px] overflow-y-auto">
                                  <div className={`px-3 py-2 border-b sticky top-0 z-10 flex items-center justify-between ${isWireframe ? 'border-black bg-white' : 'border-slate-800 bg-slate-950'}`}>
                                     <span className={`text-xs ${isWireframe ? 'font-bold text-black' : 'font-semibold text-slate-400'}`}>{group.items.length} Events</span>
                                  </div>
                                  <div className="py-1">
                                     {group.items.map(item => {
                                       const isItemActive = activeId === item.id;
                                       return (
                                         <button
                                           key={item.id}
                                           onClick={(e) => {
                                              e.stopPropagation();
                                              scrollToItem(item.id);
                                           }}
                                           className={`w-full flex items-center gap-2 px-3 py-2 text-left transition-colors border-l-2
                                              ${isWireframe ? `hover:bg-slate-100 ${isItemActive ? 'bg-slate-100 border-black' : 'border-transparent'}` : `hover:bg-slate-900 ${isItemActive ? 'bg-slate-900 border-indigo-500' : 'border-transparent'}`}
                                           `}
                                         >
                                           <div className={`w-1.5 h-1.5 flex-shrink-0 ${isWireframe ? 'rounded-none bg-black' : `rounded-full ${item.officer.color}`}`} />
                                           <div className="flex-1 min-w-0">
                                             <div className={`text-xs truncate ${isWireframe ? 'text-black' : (isItemActive ? 'text-white font-medium' : 'text-slate-400')}`}>
                                               {item.title}
                                             </div>
                                             <div className={`text-[10px] ${isWireframe ? 'text-black opacity-60' : 'text-slate-500'}`}>
                                               {item.timestamp}
                                             </div>
                                           </div>
                                         </button>
                                       );
                                     })}
                                  </div>
                               </div>
                            ) : (
                               <div className="p-2">
                                  <p className={`text-xs font-medium ${isWireframe ? 'text-black' : 'text-white'}`}>{group.items[0].title}</p>
                                  <p className={`text-[10px] ${isWireframe ? 'text-black opacity-60' : 'text-slate-400'}`}>{group.items[0].timestamp}</p>
                               </div>
                            )}
                         </TooltipContent>
                      </Tooltip>
                   );
                })}
             </div>
          </div>

          {/* Center: Main Timeline Feed */}
          <ScrollArea className="flex-1 pr-4 h-full">
             <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto pb-8 pt-[-7px] pl-0 pr-[0px]">
                <div className="mb-6">
                  {/*} <h2 className="text-lg font-semibold text-slate-900">Case #24-8892 Timeline</h2> */}
                </div>

                <div className="space-y-0">
                   {processedItems.map((item, index) => {
                      const refNumber = mediaIndices.get(item.id);
                      const relatedRefNumber = item.relatedId ? mediaIndices.get(item.relatedId) : undefined;

                      return (
                        <TimelineItem
                          key={item.id}
                          item={item}
                          zoomLevel={zoomLevel[0]}
                          expanded={expandedId === item.id}
                          onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
                          refNumber={refNumber}
                          relatedRefNumber={relatedRefNumber}
                          onJumpTo={scrollToItem}
                          isHighlighted={item.isHighlighted}
                          onHighlight={() => toggleHighlight(item.id)}
                          isWireframe={isWireframe}
                          onNavigateToFiles={onNavigateToFiles}
                          onOpenAssetOverlay={onOpenAssetOverlay}
                          showAIInsights={showAIInsights}
                          showImmutableRecord={showImmutableRecord}
                          isFocused={focusedEvidenceId === item.id || activeId === item.id}
                          allItems={allSortedItems}
                          titleDisplayMode={titleDisplayMode}
                          showTags={showTags}
                        />
                      );
                   })}
                </div>

                <div className="flex items-center gap-4 mt-8 pl-8 opacity-50">
                   <div className="h-px bg-slate-200 flex-1" />
                   <span className="text-xs text-slate-400">End of Evidence Log</span>
                   <div className="h-px bg-slate-200 flex-1" />
                </div>
             </div>
          </ScrollArea>
        </div>
      </div>
    </TooltipProvider>
  );
}
