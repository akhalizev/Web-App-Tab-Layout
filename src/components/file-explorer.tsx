import { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  FileText,
  Image,
  Video,
  File,
  Download,
  Eye,
  Lock,
  Search,
  Plus,
  FolderPlus,
  FilePlus,
  Move,
  PencilLine,
  Trash2,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Clock,
  Share2,
  EyeOff,
  MoreHorizontal,
  Star,
  MapPin,
  Mic,
  Camera,
  Check
} from "lucide-react";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { auditLogData } from "./case-timeline-evidence";
import { TagFilterBar } from "./tag-filter-bar";
import { TagBadge } from "./tag-badge";
import { TagSelector } from "./tag-selector";

// Timeline tag types based on concept.md
export type TimelineTag =
  | "Incident"
  | "Arrest"
  | "Interview"
  | "Search Warrant"
  | "Evidence Collection"
  | "Lab / Forensics"
  | "Charging Decision"
  | "Court Filing"
  | "Intelligence / Tip"
  | "Administrative";

interface FileNode {
  id: string;
  name: string;
  type: "folder" | "file";
  size?: string;
  modifiedDate?: string;
  modifiedBy?: string;
  fileType?: "document" | "image" | "video" | "other";
  protected?: boolean;
  children?: FileNode[];

  // Timeline integration fields
  eventDateTime?: string;        // ISO timestamp from metadata
  primaryTag?: TimelineTag;      // Maps to evidence type
  secondaryTags?: string[];      // Additional filters
  thumbnail?: string;            // Preview for timeline card
  linkedEvidenceId?: string;     // References timeline evidence item (e.g., "EV-2024-001")
  tags?: string[];               // Tag IDs for filtering and organization
}

const fileTree: FileNode[] = [
  {
    id: "1",
    name: "Body Camera Footage",
    type: "folder",
    children: [
      {
        id: "1-1",
        name: "EV-2024-001_Initial_Contact_at_Scene.mp4",
        type: "file",
        fileType: "video",
        size: "2.8 GB",
        modifiedDate: "Oct 14, 2024",
        modifiedBy: "Ofc. Sarah Ramirez",
        linkedEvidenceId: "EV-2024-001",
        primaryTag: "Evidence Collection",
        eventDateTime: "2024-10-14T14:32:15Z",
        tags: ["tag-key-evidence", "tag-suspect", "tag-verified"]
      },
      {
        id: "1-2",
        name: "EV-2024-007_Suspect_Interview_Field.mp4",
        type: "file",
        fileType: "video",
        size: "1.9 GB",
        modifiedDate: "Oct 14, 2024",
        modifiedBy: "Sgt. David Ross",
        linkedEvidenceId: "EV-2024-007",
        primaryTag: "Interview",
        eventDateTime: "2024-10-14T16:45:00Z",
        tags: ["tag-suspect", "tag-key-evidence"]
      },
      {
        id: "1-3",
        name: "EV-2024-013_Search_Warrant_Execution.mp4",
        type: "file",
        fileType: "video",
        size: "6.2 GB",
        modifiedDate: "Nov 01, 2024",
        modifiedBy: "Ofc. Sarah Ramirez",
        linkedEvidenceId: "EV-2024-013",
        primaryTag: "Search Warrant",
        eventDateTime: "2024-11-01T09:15:00Z",
        tags: ["tag-suspect", "tag-key-evidence"]
      }
    ]
  },
  {
    id: "2",
    name: "Dash Camera Footage",
    type: "folder",
    children: [
      {
        id: "2-1",
        name: "EV-2024-015_Dashcam_Front_Unit_492.mp4",
        type: "file",
        fileType: "video",
        size: "3.4 GB",
        modifiedDate: "Oct 14, 2024",
        modifiedBy: "Ofc. Sarah Ramirez",
        linkedEvidenceId: "EV-2024-015",
        primaryTag: "Evidence Collection",
        eventDateTime: "2024-10-14T14:30:00Z",
        tags: ["tag-key-evidence", "tag-suspect"]
      }
    ]
  },
  {
    id: "3",
    name: "CCTV & Surveillance",
    type: "folder",
    children: [
      {
        id: "3-1",
        name: "EV-2024-005_Shop_CCTV_External.mp4",
        type: "file",
        fileType: "video",
        size: "1.1 GB",
        modifiedDate: "Oct 14, 2024",
        modifiedBy: "Det. Mike Chen",
        linkedEvidenceId: "EV-2024-005",
        primaryTag: "Evidence Collection",
        eventDateTime: "2024-10-14T14:25:00Z",
        tags: ["tag-key-evidence", "tag-crime-scene"]
      },
      {
        id: "3-2",
        name: "EV-2024-009_Holding_Cell_Video.mp4",
        type: "file",
        fileType: "video",
        size: "3.2 GB",
        modifiedDate: "Oct 15, 2024",
        modifiedBy: "Det. Mike Chen",
        linkedEvidenceId: "EV-2024-009",
        primaryTag: "Evidence Collection",
        eventDateTime: "2024-10-15T08:30:00Z",
        tags: ["tag-suspect"]
      },
      {
        id: "3-3",
        name: "EV-2024-019_Ring_Doorbell_Footage.mp4",
        type: "file",
        fileType: "video",
        size: "487 MB",
        modifiedDate: "Nov 05, 2024",
        modifiedBy: "Det. Mike Chen",
        linkedEvidenceId: "EV-2024-019",
        primaryTag: "Evidence Collection",
        eventDateTime: "2024-11-05T18:22:00Z"
      },
      {
        id: "3-4",
        name: "EV-2025-001_Court_Transport_Video.mp4",
        type: "file",
        fileType: "video",
        size: "2.1 GB",
        modifiedDate: "Jan 10, 2025",
        modifiedBy: "Det. Mike Chen",
        linkedEvidenceId: "EV-2025-001",
        primaryTag: "Administrative",
        eventDateTime: "2025-01-10T14:00:00Z"
      }
    ]
  },
  {
    id: "4",
    name: "Audio Recordings",
    type: "folder",
    children: [
      {
        id: "4-1",
        name: "EV-2024-002_911_Call_Recording.mp3",
        type: "file",
        fileType: "audio",
        size: "3.2 MB",
        modifiedDate: "Oct 14, 2024",
        modifiedBy: "Dispatch",
        linkedEvidenceId: "EV-2024-002",
        primaryTag: "Incident",
        eventDateTime: "2024-10-14T14:30:00Z"
      },
      {
        id: "4-2",
        name: "EV-2024-010_Witness_Statement_John_Doe.mp3",
        type: "file",
        fileType: "audio",
        size: "98 MB",
        modifiedDate: "Oct 16, 2024",
        modifiedBy: "Det. Mike Chen",
        linkedEvidenceId: "EV-2024-010",
        primaryTag: "Interview",
        eventDateTime: "2024-10-16T10:00:00Z"
      },
      {
        id: "4-3",
        name: "EV-2024-018_Jail_Call_Recording.mp3",
        type: "file",
        fileType: "audio",
        size: "27 MB",
        modifiedDate: "Oct 25, 2024",
        modifiedBy: "System",
        linkedEvidenceId: "EV-2024-018",
        primaryTag: "Evidence Collection",
        eventDateTime: "2024-10-25T15:30:00Z"
      }
    ]
  },
  {
    id: "5",
    name: "Evidence Photos",
    type: "folder",
    children: [
      {
        id: "5-1",
        name: "Scene Photos",
        type: "folder",
        children: [
          {
            id: "5-1-1",
            name: "EV-2024-003_Evidence_Marker_1_Weapon.jpg",
            type: "file",
            fileType: "image",
            size: "8.4 MB",
            modifiedDate: "Oct 14, 2024",
            modifiedBy: "Det. Mike Chen",
            linkedEvidenceId: "EV-2024-003",
            primaryTag: "Evidence Collection",
            eventDateTime: "2024-10-14T15:00:00Z"
          },
          {
            id: "5-1-2",
            name: "EV-2024-006_Suspect_Vehicle_Plate.jpg",
            type: "file",
            fileType: "image",
            size: "6.7 MB",
            modifiedDate: "Oct 14, 2024",
            modifiedBy: "Ofc. Sarah Ramirez",
            linkedEvidenceId: "EV-2024-006",
            primaryTag: "Evidence Collection",
            eventDateTime: "2024-10-14T14:35:00Z"
          }
        ]
      },
      {
        id: "5-2",
        name: "Search & Seizure",
        type: "folder",
        children: [
          {
            id: "5-2-1",
            name: "EV-2024-012_Evidence_Photo_Laptop.jpg",
            type: "file",
            fileType: "image",
            size: "7.2 MB",
            modifiedDate: "Nov 01, 2024",
            modifiedBy: "Ofc. Sarah Ramirez",
            linkedEvidenceId: "EV-2024-012",
            primaryTag: "Evidence Collection",
            eventDateTime: "2024-11-01T09:20:00Z"
          }
        ]
      }
    ]
  },
  {
    id: "6",
    name: "Reports & Analysis",
    type: "folder",
    children: [
      {
        id: "6-1",
        name: "Forensic Reports",
        type: "folder",
        children: [
          {
            id: "6-1-1",
            name: "EV-2024-008_Forensic_Report_Vehicle.pdf",
            type: "file",
            fileType: "document",
            size: "4.2 MB",
            modifiedDate: "Oct 15, 2024",
            modifiedBy: "System",
            linkedEvidenceId: "EV-2024-008",
            primaryTag: "Lab / Forensics",
            eventDateTime: "2024-10-15T14:00:00Z"
          },
          {
            id: "6-1-2",
            name: "EV-2024-014_Lab_Report_DNA.pdf",
            type: "file",
            fileType: "document",
            size: "2.8 MB",
            modifiedDate: "Dec 15, 2024",
            modifiedBy: "System",
            linkedEvidenceId: "EV-2024-014",
            primaryTag: "Lab / Forensics",
            eventDateTime: "2024-12-15T11:00:00Z"
          },
          {
            id: "6-1-3",
            name: "EV-2024-017_Ballistics_Analysis.pdf",
            type: "file",
            fileType: "document",
            size: "3.6 MB",
            modifiedDate: "Oct 20, 2024",
            modifiedBy: "Lab Tech J. Smith",
            linkedEvidenceId: "EV-2024-017",
            primaryTag: "Lab / Forensics",
            eventDateTime: "2024-10-20T16:00:00Z"
          },
          {
            id: "6-1-4",
            name: "EV-2024-022_Toxicology_Report.pdf",
            type: "file",
            fileType: "document",
            size: "1.9 MB",
            modifiedDate: "Dec 01, 2024",
            modifiedBy: "Lab Tech J. Smith",
            linkedEvidenceId: "EV-2024-022",
            primaryTag: "Lab / Forensics",
            eventDateTime: "2024-12-01T09:30:00Z"
          }
        ]
      },
      {
        id: "6-2",
        name: "Digital Forensics",
        type: "folder",
        children: [
          {
            id: "6-2-1",
            name: "EV-2024-016_Mobile_Extraction_Report.pdf",
            type: "file",
            fileType: "document",
            size: "18.4 MB",
            modifiedDate: "Oct 17, 2024",
            modifiedBy: "Det. Mike Chen",
            linkedEvidenceId: "EV-2024-016",
            primaryTag: "Lab / Forensics",
            eventDateTime: "2024-10-17T13:00:00Z"
          },
          {
            id: "6-2-2",
            name: "EV-2024-021_Social_Media_Cloud_Extract.pdf",
            type: "file",
            fileType: "document",
            size: "12.7 MB",
            modifiedDate: "Nov 20, 2024",
            modifiedBy: "Det. Mike Chen",
            linkedEvidenceId: "EV-2024-021",
            primaryTag: "Lab / Forensics",
            eventDateTime: "2024-11-20T10:00:00Z"
          }
        ]
      },
      {
        id: "6-3",
        name: "Transcriptions",
        type: "folder",
        children: [
          {
            id: "6-3-1",
            name: "EV-2024-004_Automated_Transcription_EV_2024_001.pdf",
            type: "file",
            fileType: "document",
            size: "892 KB",
            modifiedDate: "Oct 14, 2024",
            modifiedBy: "System",
            linkedEvidenceId: "EV-2024-004",
            primaryTag: "Administrative",
            eventDateTime: "2024-10-14T16:00:00Z"
          }
        ]
      }
    ]
  },
  {
    id: "7",
    name: "Legal Documents",
    type: "folder",
    children: [
      {
        id: "7-1",
        name: "Warrants",
        type: "folder",
        children: [
          {
            id: "7-1-1",
            name: "EV-2024-011_Search_Warrant_Residence.pdf",
            type: "file",
            fileType: "document",
            size: "1.4 MB",
            modifiedDate: "Nov 01, 2024",
            modifiedBy: "ADA Patricia Williams",
            linkedEvidenceId: "EV-2024-011",
            primaryTag: "Search Warrant",
            eventDateTime: "2024-11-01T08:00:00Z"
          }
        ]
      },
      {
        id: "7-2",
        name: "Motions & Filings",
        type: "folder",
        children: [
          {
            id: "7-2-1",
            name: "EV-2025-002_Defense_Motion_to_Suppress.pdf",
            type: "file",
            fileType: "document",
            size: "2.1 MB",
            modifiedDate: "Jan 05, 2025",
            modifiedBy: "Clerk of Court",
            linkedEvidenceId: "EV-2025-002",
            primaryTag: "Court Filing",
            eventDateTime: "2025-01-05T14:00:00Z"
          }
        ]
      },
      {
        id: "7-3",
        name: "Subpoena Returns",
        type: "folder",
        children: [
          {
            id: "7-3-1",
            name: "EV-2024-020_Bank_Records_Return.pdf",
            type: "file",
            fileType: "document",
            size: "5.8 MB",
            modifiedDate: "Nov 10, 2024",
            modifiedBy: "ADA Patricia Williams",
            linkedEvidenceId: "EV-2024-020",
            primaryTag: "Evidence Collection",
            eventDateTime: "2024-11-10T15:00:00Z"
          }
        ]
      }
    ]
  }
];

// Count total files in a folder (recursively)
const countFilesInFolder = (node: FileNode): number => {
  if (node.type === "file") {
    return 0;
  }

  let count = 0;
  if (node.children) {
    for (const child of node.children) {
      if (child.type === "file") {
        count++;
      } else if (child.type === "folder") {
        count += countFilesInFolder(child);
      }
    }
  }
  return count;
};

const getFileIcon = (node: FileNode) => {
  if (node.type === "folder") {
    return null; // Will be handled separately with open/closed state
  }

  switch (node.fileType) {
    case "document":
      return <FileText className="size-4 text-blue-500" />;
    case "image":
      return <Image className="size-4 text-green-500" />;
    case "photo":
      return <Camera className="size-4 text-green-500" />;
    case "video":
      return <Video className="size-4 text-purple-500" />;
    case "audio":
      return <Mic className="size-4 text-orange-500" />;
    default:
      return <File className="size-4 text-slate-500" />;
  }
};

interface FileTreeNodeProps {
  node: FileNode;
  level: number;
  onPreview: (node: FileNode) => void;
  selectedFileId: string | null;
  onNavigateToTimeline?: (evidenceId: string) => void;
  expandedFolders: Set<string>;
  onToggleFolder: (id: string) => void;
  highlightedItems?: Set<string>;
  onToggleHighlight?: (evidenceId: string) => void;
  evidenceTimestampMap?: Map<string, string>;
  onOpenAssetDetails?: (node: FileNode) => void;
  selectedItemForMove?: FileNode | null;
  onSelectForMove?: (node: FileNode) => void;
  onAddTag?: (nodeId: string, tagId: string) => void;
  onRemoveTag?: (nodeId: string, tagId: string) => void;
}

function FileTreeNode({ node, level, onPreview, selectedFileId, onNavigateToTimeline, expandedFolders, onToggleFolder, highlightedItems, onToggleHighlight, evidenceTimestampMap, onOpenAssetDetails, selectedItemForMove, onSelectForMove, onAddTag, onRemoveTag }: FileTreeNodeProps) {
  const isExpanded = expandedFolders.has(node.id);
  const isSelectedForMove = selectedItemForMove?.id === node.id;

  const handleToggle = (e: React.MouseEvent) => {
    // Check if Ctrl/Cmd key is pressed for selection
    if (e.ctrlKey || e.metaKey) {
      e.stopPropagation();
      if (onSelectForMove) {
        onSelectForMove(node);
      }
      return;
    }

    if (node.type === "folder") {
      onToggleFolder(node.id);
    }
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.type === "file") {
      onPreview(node);
    }
  };

  const handleViewOnTimeline = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.linkedEvidenceId && onNavigateToTimeline) {
      onNavigateToTimeline(node.linkedEvidenceId);
    }
  };

  const handleToggleHighlight = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.linkedEvidenceId && onToggleHighlight) {
      onToggleHighlight(node.linkedEvidenceId);
    }
  };

  const handleFileNameClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.type === "file" && onOpenAssetDetails) {
      onOpenAssetDetails(node);
    }
  };

  const isSelected = node.type === "file" && node.id === selectedFileId;
  const isHighlighted = node.type === "file" && node.linkedEvidenceId && highlightedItems?.has(node.linkedEvidenceId);

  return (
    <div>
      <div
        id={`file-node-${node.id}`}
        className={`flex items-center gap-2 py-2 hover:bg-slate-50 rounded cursor-pointer group ${
          level > 0 ? 'ml-' + (level * 4) : ''
        } ${isSelected ? 'bg-blue-50 border border-blue-200 mx-3 px-3' : 'px-3'} ${isHighlighted ? 'bg-amber-50/50 border-l-2 border-l-amber-400' : ''} ${isSelectedForMove ? 'bg-purple-50 border border-purple-300 ring-2 ring-purple-200' : ''}`}
        style={{ paddingLeft: isSelected ? `${level * 24 + 12 + (node.type === "file" ? 24 : 0)}px` : `${level * 24 + 12 + (node.type === "file" ? 24 : 0)}px` }}
        onClick={handleToggle}
      >
        {/* Expand/Collapse Icon */}
        {node.type === "folder" && (
          <div className="flex-shrink-0">
            {isExpanded ? (
              <ChevronDown className="size-4 text-slate-500" />
            ) : (
              <ChevronRight className="size-4 text-slate-500" />
            )}
          </div>
        )}

        {/* File/Folder Icon */}
        <div className="flex-shrink-0">
          {node.type === "folder" ? (
            isExpanded ? (
              <FolderOpen className="size-4 text-amber-500" />
            ) : (
              <Folder className="size-4 text-amber-500" />
            )
          ) : (
            getFileIcon(node)
          )}
        </div>

        {/* Name and File count grouped together */}
        <div className="flex items-center gap-2 min-w-0 flex-1 max-w-[400px]">
          <span
            className={`text-slate-900 truncate ${node.type === "file" ? "cursor-pointer hover:underline hover:text-blue-600" : ""}`}
            onClick={node.type === "file" ? handleFileNameClick : undefined}
            title={node.name}
          >
            {node.name}
          </span>
          {node.type === "folder" && (
            <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 text-[10px] h-5 flex-shrink-0">
              {countFilesInFolder(node)} files
            </Badge>
          )}
        </div>

        {/* Spacer to push remaining items to the right */}
        <div className="flex-1 min-w-0" />

        {/* Tags */}
        {node.type === "file" && (
          <div className="flex items-center gap-1">
            {node.tags && node.tags.length > 0 && (
              <>
                {node.tags.slice(0, 2).map(tagId => (
                  <TagBadge
                    key={tagId}
                    tagId={tagId}
                    size="sm"
                    showRemove={true}
                    onRemove={() => onRemoveTag?.(node.id, tagId)}
                  />
                ))}
                {node.tags.length > 2 && (
                  <span className="text-[10px] text-slate-500">+{node.tags.length - 2}</span>
                )}
              </>
            )}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              {onAddTag && (
                <TagSelector
                  currentTags={node.tags || []}
                  onAddTag={(tagId) => onAddTag(node.id, tagId)}
                  variant="icon"
                />
              )}
            </div>
          </div>
        )}

        {/* Timeline Badge for linked files */}
        {node.type === "file" && node.linkedEvidenceId && (
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200 text-[10px] h-5 px-1.5 flex items-center gap-1 cursor-pointer hover:bg-blue-100 transition-colors font-mono"
            onClick={handleViewOnTimeline}
            title="View on timeline"
          >
            <Clock className="size-3" />
            {evidenceTimestampMap?.get(node.linkedEvidenceId) || "Timeline"}
          </Badge>
        )}

        {/* Protected Badge */}
        {node.protected && (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            <Lock className="size-3 mr-1" />
            Suppressed
          </Badge>
        )}

        {/* File Info */}
        {node.type === "file" && (
          <>
            <span className="text-slate-600 text-sm">{node.size}</span>

            {/* Action Buttons */}
            <div className="flex gap-1">
              {/* Eye and Download - always require hover */}
              <button
                onClick={handlePreview}
                className="p-1 hover:bg-slate-200 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Eye className="size-4 text-slate-600" />
              </button>
              <button className="p-1 hover:bg-slate-200 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                <Download className="size-4 text-slate-600" />
              </button>
              {/* Star - permanently visible when highlighted, otherwise on hover */}
              {node.linkedEvidenceId && onToggleHighlight && (
                <button
                  onClick={handleToggleHighlight}
                  className={`p-1 hover:bg-slate-200 rounded transition-opacity ${isHighlighted ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                  title={isHighlighted ? "Remove from Highlights" : "Add to Highlights"}
                >
                  <Star className={`size-4 ${isHighlighted ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Children */}
      {node.type === "folder" && isExpanded && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onPreview={onPreview}
              selectedFileId={selectedFileId}
              onNavigateToTimeline={onNavigateToTimeline}
              expandedFolders={expandedFolders}
              onToggleFolder={onToggleFolder}
              highlightedItems={highlightedItems}
              onToggleHighlight={onToggleHighlight}
              evidenceTimestampMap={evidenceTimestampMap}
              onOpenAssetDetails={onOpenAssetDetails}
              selectedItemForMove={selectedItemForMove}
              onSelectForMove={onSelectForMove}
              onAddTag={onAddTag}
              onRemoveTag={onRemoveTag}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// File Preview Panel Component
interface FilePreviewPanelProps {
  file: FileNode | null;
  onClose: () => void;
  isWireframe: boolean;
}

function FilePreviewPanel({ file, onClose, isWireframe }: FilePreviewPanelProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  if (!file) return null;

  const hasTranscript = file.fileType === 'video' || (file.fileType === 'other' && file.name.endsWith('.mp3'));

  const renderPreviewContent = () => {
    switch (file.fileType) {
      case "video":
        return (
          <div className="space-y-4">
            <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-slate-900" />
              <div className="relative z-10 text-center">
                <Video className="size-16 text-slate-500 mx-auto mb-4" />
                <p className="text-slate-400 mb-4">Video Preview</p>
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="size-4 mr-2" /> : <Play className="size-4 mr-2" />}
                    {isPlaying ? "Pause" : "Play"}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Duration:</span>
                <span>4:23</span>
              </div>
              <div className="flex justify-between">
                <span>Resolution:</span>
                <span>1920x1080</span>
              </div>
              <div className="flex justify-between">
                <span>Format:</span>
                <span>MP4</span>
              </div>
            </div>
          </div>
        );

      case "image":
        return (
          <div className="space-y-4">
            <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100" />
              <div className="relative z-10 text-center">
                <Image className="size-16 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600">Image Preview</p>
                <p className="text-slate-400 mt-2">Evidence photograph</p>
              </div>
            </div>
            <div className="text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Dimensions:</span>
                <span>3024x4032</span>
              </div>
              <div className="flex justify-between">
                <span>Format:</span>
                <span>JPEG</span>
              </div>
              <div className="flex justify-between">
                <span>Color Space:</span>
                <span>sRGB</span>
              </div>
            </div>
          </div>
        );

      case "document":
        return (
          <div className="space-y-4">
            <div className="aspect-[8.5/11] bg-white border-2 border-slate-200 rounded-lg p-8 overflow-auto">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FileText className="size-5 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-slate-900 mb-2">Document Preview</h3>
                    <p className="text-slate-600 leading-relaxed">
                      This is a preview of the {file.name.includes('Forensic') ? 'forensic report' :
                      file.name.includes('Lab') ? 'laboratory analysis' :
                      file.name.includes('Warrant') ? 'legal warrant' : 'official document'}.
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="h-3 bg-slate-200 rounded w-full" />
                      <div className="h-3 bg-slate-200 rounded w-5/6" />
                      <div className="h-3 bg-slate-200 rounded w-4/6" />
                      <div className="h-3 bg-slate-200 rounded w-full" />
                      <div className="h-3 bg-slate-200 rounded w-3/6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Pages:</span>
                <span>{Math.floor(Math.random() * 20) + 5}</span>
              </div>
              <div className="flex justify-between">
                <span>Format:</span>
                <span>PDF</span>
              </div>
            </div>
          </div>
        );

      case "other":
        // Audio files
        if (file.name.endsWith('.mp3')) {
          return (
            <div className="space-y-4">
              <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-slate-900" />
                <div className="relative z-10 text-center">
                  <Volume2 className="size-16 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">Audio Preview</p>
                  <div className="flex gap-2 justify-center">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="size-4 mr-2" /> : <Play className="size-4 mr-2" />}
                      {isPlaying ? "Pause" : "Play"}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                    </Button>
                  </div>
                </div>
              </div>
              <div className="text-slate-600 space-y-1">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span>{file.name.includes('911') ? '2:34' : file.name.includes('Witness') ? '12:45' : '8:17'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bitrate:</span>
                  <span>320 kbps</span>
                </div>
                <div className="flex justify-between">
                  <span>Format:</span>
                  <span>MP3</span>
                </div>
              </div>
            </div>
          );
        }

      default:
        return (
          <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <File className="size-16 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No preview available</p>
            </div>
          </div>
        );
    }
  };

  return (
    <Card className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            {getFileIcon(file)}
            <h3 className={`text-slate-900 truncate ${isWireframe ? 'font-mono' : ''}`}>{file.name}</h3>
          </div>
          <div className={`flex items-center gap-2 text-slate-600 flex-wrap ${isWireframe ? 'font-mono' : ''}`}>
            <span>{file.size}</span>
            <span>•</span>
            <span>Modified {file.modifiedDate}</span>
            <span>•</span>
            <span>by {file.modifiedBy}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="flex-shrink-0">
          <X className="size-4" />
        </Button>
      </div>

      {/* Tabs Content */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <Tabs defaultValue="preview">
            <TabsList className="grid w-full grid-cols-4 mb-1">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="metadata">Metadata</TabsTrigger>
              <TabsTrigger value="transcript" disabled={!hasTranscript}>Transcript</TabsTrigger>
              <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            </TabsList>

            <TabsContent value="preview" className="mt-0">
              {renderPreviewContent()}
            </TabsContent>

            <TabsContent value="metadata" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-slate-500">File Type</span>
                  <div className="text-sm font-medium">{file.fileType?.toUpperCase() || 'N/A'}</div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500">File Size</span>
                  <div className="text-sm font-medium">{file.size}</div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500">Modified Date</span>
                  <div className="text-sm font-medium">{file.modifiedDate}</div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500">Modified By</span>
                  <div className="text-sm font-medium">{file.modifiedBy}</div>
                </div>
                {file.linkedEvidenceId && (
                  <>
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500">Evidence ID</span>
                      <div className="text-sm font-medium font-mono">{file.linkedEvidenceId}</div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500">Category</span>
                      <div className="text-sm font-medium">{file.primaryTag || 'N/A'}</div>
                    </div>
                  </>
                )}
                <div className="space-y-1">
                  <span className="text-xs text-slate-500">Hash (SHA-256)</span>
                  <div className="text-sm font-mono truncate" title="a3f5d8b9e2c7...">
                    a3f5d8b9e2c7...
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500">GPS Coordinates</span>
                  <div className="text-sm font-mono flex items-center gap-1 text-blue-600 cursor-pointer hover:underline">
                    <MapPin className="size-3" />
                    34.0522°N, 118.2437°W
                  </div>
                </div>
              </div>

              <div className="h-40 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-slate-400 text-sm">
                <MapPin className="size-4 mr-2" /> Map Preview Placeholder
              </div>
            </TabsContent>

            <TabsContent value="transcript" className="mt-0 space-y-4">
              <div className="border rounded-md p-4 bg-slate-50 text-sm font-mono space-y-3 h-[300px] overflow-y-auto">
                <p><span className="text-slate-400">[00:00]</span> <span className="font-bold text-blue-700">Ofc. Ramirez:</span> Dispatch, show me 10-23 at the 400 block.</p>
                <p><span className="text-slate-400">[00:05]</span> <span className="font-bold text-slate-700">Subject:</span> Why are you stopping me?</p>
                <p><span className="text-slate-400">[00:14]</span> <span className="bg-yellow-100 font-bold text-blue-700">Ofc. Ramirez:</span> Keep your hands where I can see them! Drop it!</p>
                <p><span className="text-slate-400">[00:20]</span> <span className="italic text-slate-500">(Metallic clatter sound detected)</span></p>
                <p><span className="text-slate-400">[00:25]</span> <span className="font-bold text-blue-700">Ofc. Ramirez:</span> Dispatch, shots fired. Suspect disarmed.</p>
              </div>
            </TabsContent>

            <TabsContent value="audit" className="mt-0 space-y-4">
              <div className={`border rounded-lg overflow-hidden ${isWireframe ? 'border-2 border-black rounded-none' : ''}`}>
                <div className="overflow-x-auto">
                  <ScrollArea className="h-[300px]">
                    <Table className="w-full table-fixed">
                      <TableHeader>
                        <TableRow className={isWireframe ? 'border-b-2 border-black' : ''}>
                          <TableHead className={`w-[60px] ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                            Seq. No
                          </TableHead>
                          <TableHead className={`w-[120px] ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                            Captured On
                          </TableHead>
                          <TableHead className={`w-[100px] ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                            Username
                          </TableHead>
                          <TableHead className={isWireframe ? 'font-mono' : ''}>
                            Activity
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {file.linkedEvidenceId && auditLogData
                          .filter(entry => entry.evidenceId === file.linkedEvidenceId)
                          .map((entry) => (
                            <TableRow
                              key={entry.id}
                              className={isWireframe ? 'border-b-2 border-black' : ''}
                            >
                              <TableCell className={`text-xs truncate ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                {entry.seqNo}
                              </TableCell>
                              <TableCell className={`text-xs truncate ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                {entry.capturedOn}
                              </TableCell>
                              <TableCell className={`text-xs truncate ${isWireframe ? 'font-mono border-r-2 border-black' : ''}`}>
                                {entry.username}
                              </TableCell>
                              <TableCell className={`text-xs break-words ${isWireframe ? 'font-mono' : ''}`}>
                                {entry.activity}
                              </TableCell>
                            </TableRow>
                          ))}
                      {(!file.linkedEvidenceId || auditLogData.filter(entry => entry.evidenceId === file.linkedEvidenceId).length === 0) && (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-slate-500 text-sm py-8">
                            No audit trail data available for this file
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </ScrollArea>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>

      {/* Footer Actions */}
      <div className="p-4 border-t space-y-2">
        {/* Primary Actions Row */}
        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button className="gap-2">
            <Download className="size-4" />
            Download
          </Button>
        </div>
        {/* Share and Redacted Actions Row */}
        <div className="flex gap-2 justify-between pt-2 border-t">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="size-4" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-orange-600 hover:text-orange-700 border-orange-200 hover:bg-orange-50">
              <EyeOff className="size-4" />
              Redact
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function FileExplorer({ isWireframe, onNavigateToTimeline, focusedFileId, highlightedItems, onToggleHighlight, evidenceData = [] }: {
  isWireframe: boolean;
  onNavigateToTimeline?: (evidenceId: string) => void;
  focusedFileId?: string | null;
  highlightedItems?: Set<string>;
  onToggleHighlight?: (evidenceId: string) => void;
  evidenceData?: Array<{ id: string; timestamp: string; [key: string]: any }>;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("All Items");
  const [previewFile, setPreviewFile] = useState<FileNode | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["1", "2", "3", "4", "5", "6", "7"])); // Start with top level expanded
  const [assetDetailsFile, setAssetDetailsFile] = useState<FileNode | null>(null);
  const [showNewFolderDialog, setShowNewFolderDialog] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [fileTreeState, setFileTreeState] = useState<FileNode[]>(fileTree);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showMoveDialog, setShowMoveDialog] = useState(false);
  const [selectedDestinationFolder, setSelectedDestinationFolder] = useState<string | null>(null);
  const [selectedItemForMove, setSelectedItemForMove] = useState<FileNode | null>(null);
  const [selectedTagFilters, setSelectedTagFilters] = useState<string[]>([]);

  // Create a map of evidence IDs to timestamps for quick lookup
  const evidenceTimestampMap = useMemo(() => {
    const map = new Map<string, string>();
    evidenceData.forEach(item => {
      map.set(item.id, item.timestamp);
    });
    return map;
  }, [evidenceData]);

  const handlePreview = (file: FileNode) => {
    setPreviewFile(file);
  };

  const handleClosePreview = () => {
    setPreviewFile(null);
  };

  const handleOpenAssetDetails = (file: FileNode) => {
    setAssetDetailsFile(file);
  };

  const handleCloseAssetDetails = () => {
    setAssetDetailsFile(null);
  };

  const handleToggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  // Function to find file node by evidenceId and return its path
  const findFileByEvidenceId = (evidenceId: string, nodes: FileNode[], path: string[] = []): { node: FileNode | null; path: string[] } => {
    for (const node of nodes) {
      const currentPath = [...path, node.id];
      if (node.type === "file" && node.linkedEvidenceId === evidenceId) {
        return { node, path: currentPath };
      }
      if (node.type === "folder" && node.children) {
        const result = findFileByEvidenceId(evidenceId, node.children, currentPath);
        if (result.node) {
          return result;
        }
      }
    }
    return { node: null, path: [] };
  };

  // Handle focused file ID from timeline
  useEffect(() => {
    if (focusedFileId) {
      const { node, path } = findFileByEvidenceId(focusedFileId, fileTree);
      if (node) {
        // Expand all folders in the path
        const foldersToExpand = path.slice(0, -1); // All except the file itself
        setExpandedFolders(new Set(foldersToExpand));

        // Set as preview file and scroll to it
        setTimeout(() => {
          const element = document.getElementById(`file-node-${node.id}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Add permanent highlight
            element.classList.add('ring-2', 'ring-blue-500', 'ring-offset-2');
          }
        }, 100);
      }
    }
  }, [focusedFileId]);

  const handleOpenNewFolderDialog = () => {
    setShowNewFolderDialog(true);
    setNewFolderName("");
  };

  const handleCloseNewFolderDialog = () => {
    setShowNewFolderDialog(false);
    setNewFolderName("");
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;

    // Get current date
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    // Generate new folder ID
    const newId = `${Date.now()}`;

    // Create new folder
    const newFolder: FileNode = {
      id: newId,
      name: newFolderName.trim(),
      type: "folder",
      modifiedDate: dateStr,
      modifiedBy: "Current User",
      children: []
    };

    // Add folder to the root level
    setFileTreeState(prev => [...prev, newFolder]);

    // Expand the new folder
    setExpandedFolders(prev => new Set([...prev, newId]));

    // Close dialog
    handleCloseNewFolderDialog();
  };

  // Helper function to find a node by ID in the tree
  const findNodeById = (id: string, nodes: FileNode[]): FileNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.type === "folder" && node.children) {
        const found = findNodeById(id, node.children);
        if (found) return found;
      }
    }
    return null;
  };

  // Handle selecting an item for moving
  const handleSelectForMove = (node: FileNode) => {
    setSelectedItemForMove(node);
  };

  // Handle opening move dialog
  const handleOpenMoveDialog = () => {
    if (!selectedItemForMove) return;
    setShowMoveDialog(true);
    setSelectedDestinationFolder(null);
  };

  // Handle closing move dialog
  const handleCloseMoveDialog = () => {
    setShowMoveDialog(false);
    setSelectedDestinationFolder(null);
  };

  // Helper function to remove a node from the tree
  const removeNodeFromTree = (nodeId: string, nodes: FileNode[]): FileNode[] => {
    return nodes.filter(node => {
      if (node.id === nodeId) return false;
      if (node.type === "folder" && node.children) {
        node.children = removeNodeFromTree(nodeId, node.children);
      }
      return true;
    });
  };

  // Helper function to add a node to a folder
  const addNodeToFolder = (nodeToAdd: FileNode, folderId: string | null, nodes: FileNode[]): FileNode[] => {
    // If folderId is null, add to root
    if (folderId === null) {
      return [...nodes, nodeToAdd];
    }

    return nodes.map(node => {
      if (node.id === folderId && node.type === "folder") {
        return {
          ...node,
          children: [...(node.children || []), nodeToAdd]
        };
      }
      if (node.type === "folder" && node.children) {
        return {
          ...node,
          children: addNodeToFolder(nodeToAdd, folderId, node.children)
        };
      }
      return node;
    });
  };

  // Check if a folder is a descendant of another node (to prevent moving a folder into itself)
  const isDescendant = (potentialDescendantId: string, ancestorNode: FileNode): boolean => {
    if (ancestorNode.id === potentialDescendantId) return true;
    if (ancestorNode.type === "folder" && ancestorNode.children) {
      return ancestorNode.children.some(child => isDescendant(potentialDescendantId, child));
    }
    return false;
  };

  // Handle moving the selected item
  const handleMoveItem = () => {
    if (!selectedItemForMove) return;

    // Check if moving to itself or its descendant
    if (selectedDestinationFolder && selectedItemForMove.type === "folder") {
      const destinationNode = findNodeById(selectedDestinationFolder, fileTreeState);
      if (destinationNode && isDescendant(selectedDestinationFolder, selectedItemForMove)) {
        alert("Cannot move a folder into itself or its subfolder");
        return;
      }
    }

    // Remove the node from its current location
    let newTree = removeNodeFromTree(selectedItemForMove.id, fileTreeState);

    // Add the node to the new location
    newTree = addNodeToFolder(selectedItemForMove, selectedDestinationFolder, newTree);

    // Update the tree
    setFileTreeState(newTree);

    // Expand the destination folder
    if (selectedDestinationFolder) {
      setExpandedFolders(prev => new Set([...prev, selectedDestinationFolder]));
    }

    // Clear selection and close dialog
    setSelectedItemForMove(null);
    handleCloseMoveDialog();
  };

  // Get all folders for the folder picker (excluding the item being moved)
  const getAllFolders = (nodes: FileNode[], level: number = 0): Array<{ id: string; name: string; level: number }> => {
    const folders: Array<{ id: string; name: string; level: number }> = [];

    for (const node of nodes) {
      if (node.type === "folder" && node.id !== selectedItemForMove?.id) {
        folders.push({ id: node.id, name: node.name, level });
        if (node.children) {
          folders.push(...getAllFolders(node.children, level + 1));
        }
      }
    }

    return folders;
  };

  // Tag management handlers
  const handleAddTag = (nodeId: string, tagId: string) => {
    const updateNodeTags = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(node => {
        if (node.id === nodeId) {
          return {
            ...node,
            tags: [...(node.tags || []), tagId]
          };
        }
        if (node.type === "folder" && node.children) {
          return {
            ...node,
            children: updateNodeTags(node.children)
          };
        }
        return node;
      });
    };

    setFileTreeState(updateNodeTags(fileTreeState));
  };

  const handleRemoveTag = (nodeId: string, tagId: string) => {
    const updateNodeTags = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(node => {
        if (node.id === nodeId) {
          return {
            ...node,
            tags: (node.tags || []).filter(t => t !== tagId)
          };
        }
        if (node.type === "folder" && node.children) {
          return {
            ...node,
            children: updateNodeTags(node.children)
          };
        }
        return node;
      });
    };

    setFileTreeState(updateNodeTags(fileTreeState));
  };

  // Filter files based on selected tags (OR logic)
  const filterFilesByTags = (nodes: FileNode[]): FileNode[] => {
    if (selectedTagFilters.length === 0) {
      return nodes;
    }

    return nodes.map(node => {
      if (node.type === "folder" && node.children) {
        const filteredChildren = filterFilesByTags(node.children);
        if (filteredChildren.length > 0) {
          return {
            ...node,
            children: filteredChildren
          };
        }
        return null;
      }

      if (node.type === "file") {
        const hasMatchingTag = node.tags?.some(tag => selectedTagFilters.includes(tag));
        return hasMatchingTag ? node : null;
      }

      return node;
    }).filter((node): node is FileNode => node !== null);
  };

  const filteredFileTree = filterFilesByTags(fileTreeState);

  return (
    <div className={`space-y-4 ${isWireframe ? 'font-mono grayscale [&_*]:rounded-none [&_*]:shadow-none [&_*]:border-black/50' : ''}`}>
      {/* Asset Details Overlay */}
      {assetDetailsFile && createPortal(
        <div className="fixed inset-0 z-[9999] bg-white">
          <div className="w-full h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b">
              <h1 className="text-3xl text-slate-900">Asset Details screen opens here</h1>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseAssetDetails}
                className="flex-shrink-0"
              >
                <X className="size-6" />
              </Button>
            </div>
            {/* Content Placeholder */}
            <div className="flex-1 p-8">
              <div className="w-full h-full border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-slate-400">
                <div className="text-center">
                  <File className="size-24 mx-auto mb-6" />
                  <p className="text-2xl mb-4">Asset Details Content</p>
                  <p className="text-lg mt-2">File: {assetDetailsFile.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}



      {/* Search & Filter */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          {/* Actions Menu - Mobile/Tablet */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="lg:hidden">
              <Button variant="outline" size="sm" className="gap-2">
                <MoreHorizontal className="size-4" />
                Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>
                <Plus className="size-4 mr-2" />
                Add evidence to case
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FolderPlus className="size-4 mr-2" />
                New Folder
              </DropdownMenuItem>
              <DropdownMenuItem disabled={!selectedItemForMove} onClick={handleOpenMoveDialog}>
                <Move className="size-4 mr-2" />
                Move
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                <PencilLine className="size-4 mr-2" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                <Trash2 className="size-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Action Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Plus className="size-4" />
              Add evidence to case
            </Button>
            <Button variant="outline" size="sm" className="gap-2" onClick={handleOpenNewFolderDialog}>
              <FolderPlus className="size-4" />
              New Folder
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              disabled={!selectedItemForMove}
              onClick={handleOpenMoveDialog}
              title={!selectedItemForMove ? "Hold Ctrl/Cmd and click an item to select it for moving" : `Move ${selectedItemForMove.name}`}
            >
              <Move className="size-4" />
              Move
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-slate-400">
              <PencilLine className="size-4" />
              Rename
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-slate-400">
              <Trash2 className="size-4" />
              Delete
            </Button>
          </div>

          {/* Search Input */}
          <div className="flex-1 relative mx-2">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search files and folders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full min-w-[150px] max-w-md"
            />
          </div>

          {/* Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-2 text-xs font-normal min-w-[120px]">
                {filterType}
                <ChevronDown className="size-3.5 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setFilterType("All Items")}>
                All Items
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("Documents")}>
                Documents
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("Videos")}>
                Videos
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("Audio")}>
                Audio
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("Photos")}>
                Photos
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("Highlights")}>
                Highlights
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>

      {/* Tag Filter Bar */}
      <TagFilterBar
        selectedTags={selectedTagFilters}
        onToggleTag={(tagId) => {
          setSelectedTagFilters(prev =>
            prev.includes(tagId)
              ? prev.filter(t => t !== tagId)
              : [...prev, tagId]
          );
        }}
        onClearAll={() => setSelectedTagFilters([])}
      />

      {/* Main Content Area - Split View */}
      <div className="grid grid-cols-12 gap-4 h-[700px]">
        {/* File Tree - Left Side */}
        <div className={previewFile ? "col-span-7" : "col-span-12"}>
          <Card className="p-4 h-full flex flex-col">
            {/* Total Files Summary */}
            <div className="mb-3 pb-3 border-b border-slate-200">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-600 text-sm">Total Files</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-slate-900 text-xl">24</span>
                  <span className="text-slate-600 text-sm">items</span>
                </div>
              </div>
              {selectedItemForMove && (
                <div className="mt-2 p-2 bg-purple-50 border border-purple-200 rounded text-xs text-purple-700 flex items-center gap-2">
                  <Check className="size-3" />
                  <span>Selected: <strong>{selectedItemForMove.name}</strong></span>
                  <button
                    onClick={() => setSelectedItemForMove(null)}
                    className="ml-auto p-0.5 hover:bg-purple-200 rounded"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              )}
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-1">
                {filteredFileTree.map((node) => (
                  <FileTreeNode
                    key={node.id}
                    node={node}
                    level={0}
                    onPreview={handlePreview}
                    selectedFileId={previewFile?.id || null}
                    onNavigateToTimeline={onNavigateToTimeline}
                    expandedFolders={expandedFolders}
                    onToggleFolder={handleToggleFolder}
                    highlightedItems={highlightedItems}
                    onToggleHighlight={onToggleHighlight}
                    evidenceTimestampMap={evidenceTimestampMap}
                    onOpenAssetDetails={handleOpenAssetDetails}
                    selectedItemForMove={selectedItemForMove}
                    onSelectForMove={handleSelectForMove}
                    onAddTag={handleAddTag}
                    onRemoveTag={handleRemoveTag}
                  />
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {/* Preview Panel - Right Side */}
        {previewFile && (
          <div className="col-span-5 h-full">
            <FilePreviewPanel
              file={previewFile}
              onClose={handleClosePreview}
              isWireframe={isWireframe}
            />
          </div>
        )}
      </div>

      {/* New Folder Dialog */}
      <Dialog open={showNewFolderDialog} onOpenChange={handleCloseNewFolderDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Folder</DialogTitle>
            <DialogDescription>
              Enter a name for the new folder.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Label htmlFor="name">Folder Name</Label>
            <Input
              id="name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Enter folder name"
              className="w-full"
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseNewFolderDialog}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleCreateFolder}
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Move Dialog */}
      <Dialog open={showMoveDialog} onOpenChange={handleCloseMoveDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Move Item</DialogTitle>
            <DialogDescription>
              Select a destination folder for &quot;{selectedItemForMove?.name}&quot;
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Label>Destination Folder</Label>
            <ScrollArea className="h-[300px] border rounded-md p-2">
              <div className="space-y-1">
                {/* Root level option */}
                <div
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-slate-100 ${
                    selectedDestinationFolder === null ? 'bg-blue-50 border border-blue-300' : ''
                  }`}
                  onClick={() => setSelectedDestinationFolder(null)}
                >
                  <Folder className="size-4 text-amber-500" />
                  <span className="text-sm">Root / Top Level</span>
                  {selectedDestinationFolder === null && (
                    <Check className="size-4 text-blue-600 ml-auto" />
                  )}
                </div>

                {/* All folders */}
                {getAllFolders(fileTreeState).map((folder) => (
                  <div
                    key={folder.id}
                    className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-slate-100 ${
                      selectedDestinationFolder === folder.id ? 'bg-blue-50 border border-blue-300' : ''
                    }`}
                    style={{ paddingLeft: `${folder.level * 20 + 8}px` }}
                    onClick={() => setSelectedDestinationFolder(folder.id)}
                  >
                    <Folder className="size-4 text-amber-500" />
                    <span className="text-sm">{folder.name}</span>
                    {selectedDestinationFolder === folder.id && (
                      <Check className="size-4 text-blue-600 ml-auto" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
            <p className="text-xs text-slate-500">
              <strong>Tip:</strong> Hold Ctrl (or Cmd on Mac) and click on any file or folder to select it for moving.
            </p>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseMoveDialog}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleMoveItem}
              disabled={selectedDestinationFolder === undefined}
            >
              Move Here
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}