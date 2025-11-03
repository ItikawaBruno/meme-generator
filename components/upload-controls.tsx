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

interface UploadControlsProps{
    onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    resetCanvas: () => void
}

export default function UploadControls({ onImageUpload, resetCanvas }: UploadControlsProps) {
    return (
        <Card className="border border-white/10 bg-white/5 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-200">
                    <Upload className="w-5 h-5 text-emerald-500"/>
                    Start Creating
                </CardTitle>
                <CardDescription className="text-gray-400">Drop your image or click to begin</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <div className="border border-white/10 rounded-lg p-8 hover:border-emerald-500/50 transition-colors duration-300 bg-white/5">
                        <div className="text-center space-y-4">
                            <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                <Upload className="w-6 h-6 text-emerald-500"/>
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
                                    className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/20"
                                    onClick={() => document.getElementById('file-upload')?.click()}
                                >
                                    Select Image
                                </Button>
                            </div>
                        </div>
                    </div>
                    <Button 
                        variant="outline" 
                        className="w-full bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border-pink-500/20 gap-2"
                        onClick={resetCanvas}
                    >
                        <RotateCcw className="w-4 h-4"/>
                        Reset Canvas
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}