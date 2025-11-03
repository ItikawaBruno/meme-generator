import { RotateCcw, Type } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { TextElement } from "@/types/meme";


interface TextControlsPros {
    addText: () => void;
    selectedId: string | null;
    textElements: TextElement[];
    hasImage: boolean;
    updateText: (id: string, text: string) => void,
    deleteText: (id: string) => void
}

export default function TextControls({ addText, selectedId, textElements, hasImage, updateText, deleteText }: TextControlsPros) {

    const selectedText = textElements.find((el) => el.id === selectedId)

    console.log(selectedId)

    return (
        <>
            <Card className="border border-white/10 bg-white/5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-gray-200">
                        <Type className="w-5 h-5 text-emerald-500"/>
                        Text Elements
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Button 
                        className="w-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20" 
                        onClick={addText} 
                        disabled={!hasImage}
                    >
                        Add New Text Layer
                    </Button>
                </CardContent>
            </Card>
            {
                selectedId && selectedText && (
                    <Card className="border border-white/10 bg-white/5 mt-4">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-gray-200">
                                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                                Edit Text Layer
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <Label className="text-gray-300">Text Content</Label>
                                    <Input 
                                        className="mt-2 bg-white/5 border-white/10 text-gray-200 focus:border-emerald-500/50 placeholder-gray-500" 
                                        placeholder="Enter your meme text..." 
                                        value={selectedText.text} 
                                        onChange={(e) => updateText(selectedId, e.target.value)}
                                    />
                                </div>
                                <Button 
                                    variant="outline" 
                                    className="w-full bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border-pink-500/20 gap-2"
                                    onClick={() => deleteText(selectedId)}
                                >
                                    <RotateCcw className="w-4 h-4"/>
                                    Delete Layer
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )
            }
        </>
    )
}