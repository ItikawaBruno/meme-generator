'use client'

import { RotateCcw, Upload } from "lucide-react"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Button } from "./ui/button"

interface UploadControlsProps {
    onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    resetCanvas: () => void
}

export default function UploadControls({ onImageUpload, resetCanvas }: UploadControlsProps) {
    return (
        <Card className="border border-white/10 bg-[#212121]">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-zinc-200">
                    <Upload className="w-5 h-5 text-zinc-400" />
                    Start Creating
                </CardTitle>
                <CardDescription className="text-gray-400">Drop your image or click to begin</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <div className="border border-white/10 rounded-lg p-8 hover:border-white/20 transition-colors duration-300 bg-[#171717]">
                        <div className="text-center space-y-4">
                            <div className="mx-auto w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                <Upload className="w-6 h-6 text-zinc-400" />
                            </div>
                            <div>
                                <Label className="font-medium text-gray-200 block mb-1">Upload your meme template</Label>
                                <p className="text-sm text-gray-400 mb-4">JPG or PNG accepted</p>
                                <Input
                                    type="file"
                                    accept="image/jpeg,image/png"
                                    className="hidden"
                                    id="file-upload"
                                    onChange={onImageUpload}
                                />
                                <Button
                                    variant="outline"
                                    className="bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10 transition-colors"
                                    onClick={() => document.getElementById('file-upload')?.click()}
                                >
                                    Select Image
                                </Button>
                            </div>
                        </div>
                    </div>
                    <Button
                        variant="outline"
                        className="w-full bg-white/5 hover:bg-red-500/10 text-red-400 border-white/10 hover:border-red-500/30 transition-colors gap-2"
                        onClick={resetCanvas}
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset Canvas
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}