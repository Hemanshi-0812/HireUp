
import { FileText, MoreVertical, Star, Download, Eye, Link, Copy, Edit2, Trash2, Shield, History } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useDeleteResume, useDuplicateResume, useSetDefaultResume, useUpdatePrivacy } from './resumeApi';

interface ResumeCardProps {
  resume: any;
  onPreview: (resume: any) => void;
  onVersions: (resume: any) => void;
  onRename: (resume: any) => void;
  onParse: (resume: any) => void;
}

export function ResumeCard({ resume, onPreview, onVersions, onRename, onParse }: ResumeCardProps) {
  const { mutate: deleteResume } = useDeleteResume();
  const { mutate: duplicateResume } = useDuplicateResume();
  const { mutate: setDefault } = useSetDefaultResume();
  const { mutate: updatePrivacy } = useUpdatePrivacy();

  const currentVersion = resume.versions[resume.versions.length - 1];

  return (
    <Card className={`relative overflow-hidden transition-all hover:shadow-md ${resume.isDefault ? 'border-primary' : ''}`}>
      {resume.isDefault && (
        <div className="absolute top-0 right-0 p-2">
          <Badge className="bg-primary hover:bg-primary"><Star className="w-3 h-3 mr-1 fill-current" /> Default</Badge>
        </div>
      )}
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-primary/10 rounded-xl">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{resume.title}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                <span>v{resume.versions.length}</span>
                <span>•</span>
                <span>{new Date(resume.updatedAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>{(currentVersion?.fileSize / (1024 * 1024)).toFixed(2)} MB</span>
              </p>
              <div className="flex items-center gap-4 mt-3">
                <span className="text-xs flex items-center text-muted-foreground">
                  <Eye className="w-3 h-3 mr-1" /> {resume.views} Views
                </span>
                <span className="text-xs flex items-center text-muted-foreground">
                  <Download className="w-3 h-3 mr-1" /> {resume.downloads} Downloads
                </span>
                <span className="text-xs flex items-center text-muted-foreground">
                  <Shield className="w-3 h-3 mr-1" /> {resume.privacy}
                </span>
              </div>
            </div>
          </div>

          <DropdownMenu>
            {/* @ts-ignore */}
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="-mr-2 text-muted-foreground hover:text-foreground">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => onPreview(resume)} className="cursor-pointer">
                <Eye className="w-4 h-4 mr-2" /> Preview
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => window.open(currentVersion?.fileUrl, '_blank')} className="cursor-pointer">
                <Download className="w-4 h-4 mr-2" /> Download
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(currentVersion?.fileUrl)} className="cursor-pointer">
                <Link className="w-4 h-4 mr-2" /> Copy Link
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onRename(resume)} className="cursor-pointer">
                <Edit2 className="w-4 h-4 mr-2" /> Rename
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => duplicateResume(resume._id)} className="cursor-pointer">
                <Copy className="w-4 h-4 mr-2" /> Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onVersions(resume)} className="cursor-pointer">
                <History className="w-4 h-4 mr-2" /> Version History
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onParse(resume)} className="cursor-pointer font-medium text-primary focus:text-primary focus:bg-primary/10">
                <Star className="w-4 h-4 mr-2" /> Parse with AI
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setDefault(resume._id)} disabled={resume.isDefault} className="cursor-pointer">
                <Star className="w-4 h-4 mr-2" /> Set as Default
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => updatePrivacy({ id: resume._id, privacy: resume.privacy === 'Private' ? 'Public' : 'Private' })} className="cursor-pointer">
                <Shield className="w-4 h-4 mr-2" /> Make {resume.privacy === 'Private' ? 'Public' : 'Private'}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => deleteResume(resume._id)} className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer">
                <Trash2 className="w-4 h-4 mr-2" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
