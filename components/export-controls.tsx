import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Download } from "lucide-react"
import { Button } from "./ui/button"

interface ExportImageProps {
    hasImage: boolean;
    exportImage: () => void
}

export default function ExportControls({ hasImage, exportImage }: ExportImageProps) {
    return (
        <Card className="border border-white/10 bg-white/5 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-200">
                    <Download className="w-5 h-5 text-emerald-500"/>
                    Export Meme
                </CardTitle>
                <CardContent>
                    <div className="space-y-4">
                        <p className="text-sm text-gray-400">Ready to share your creation with the world?</p>
                        <Button 
                            disabled={!hasImage} 
                            className="w-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 disabled:opacity-50 disabled:hover:bg-emerald-500/10" 
                            onClick={exportImage}
                        >
                            <Download className="w-4 h-4 mr-2"/>
                            Download as PNG
                        </Button>
                    </div>
                </CardContent>
            </CardHeader>
        </Card>
    )
}