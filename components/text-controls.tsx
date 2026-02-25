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
            <Card className="border border-white/10 bg-[#212121]">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-zinc-200">
                        <Type className="w-5 h-5 text-zinc-400" />
                        Text Elements
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Button
                        className="w-full bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-colors"
                        onClick={addText}
                        disabled={!hasImage}
                    >
                        Add New Text Layer
                    </Button>
                </CardContent>
            </Card>
            {
                selectedId && selectedText && (
                    <Card className="border border-white/10 bg-[#212121] mt-4">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-zinc-200">
                                <span className="h-2 w-2 rounded-full bg-zinc-400"></span>
                                Edit Text Layer
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <Label className="text-gray-300">Text Content</Label>
                                    <Input
                                        className="mt-2 bg-[#171717] border-white/10 text-zinc-200 focus:border-white/20 placeholder-zinc-500"
                                        placeholder="Enter your meme text..."
                                        value={selectedText.text}
                                        onChange={(e) => updateText(selectedId, e.target.value)}
                                    />
                                </div>
                                <Button
                                    variant="outline"
                                    className="w-full bg-white/5 hover:bg-red-500/10 text-red-400 border-white/10 hover:border-red-500/30 transition-colors gap-2"
                                    onClick={() => deleteText(selectedId)}
                                >
                                    <RotateCcw className="w-4 h-4" />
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