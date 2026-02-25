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
        <Card className="border border-white/10 bg-[#212121]">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-zinc-200">
                    <Download className="w-5 h-5 text-zinc-400" />
                    Export Meme
                </CardTitle>
                <CardContent>
                    <div className="space-y-4">
                        <p className="text-sm text-zinc-400 mt-4">Ready to share your creation with the world?</p>
                        <Button
                            disabled={!hasImage}
                            className="w-full bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 disabled:opacity-50 transition-colors disabled:hover:bg-white/5"
                            onClick={exportImage}
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Download as PNG
                        </Button>
                    </div>
                </CardContent>
            </CardHeader>
        </Card>
    )
}