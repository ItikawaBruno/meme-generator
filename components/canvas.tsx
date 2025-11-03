import { StageSize, TextElement } from "@/types/meme";
import { Upload } from "lucide-react"
import { Layer, Stage, Image as KonvaImage } from "react-konva"
import DragableText from "./dragable";
import Konva from "konva";

interface MemeCanvasProps {
    image: HTMLImageElement | null;
    stageSize: StageSize,
    selectedId: string | null;
    textElements: TextElement[],
    onSelectText: (id: string) => void;
    stageRef: React.RefObject<Konva.Stage | null>
}

export default function MemeCanvas({ image, stageSize, selectedId, textElements, onSelectText, stageRef } : MemeCanvasProps){

    if(!image){
        return(
            <div className="border border-white/10 rounded-lg overflow-hidden flex justify-center items-center bg-white/5 backdrop-blur-sm" style={{width:stageSize.width, height:stageSize.height}}>
                <div className="text-center space-y-4">
                    <div className="relative">
                        <div className="absolute -inset-1 pointer-events-none bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full blur opacity-20"></div>
                        <div className="relative">
                            <Upload className="h-16 w-16 mx-auto text-emerald-400 opacity-50"></Upload>
                        </div>
                    </div>
                    <p className="text-gray-400 text-lg">Drop an image to begin creating</p>
                </div>
            </div>
        )
    }

    return(
        <div className="border border-white/10 rounded-lg overflow-hidden bg-white/5 backdrop-blur-sm relative group" style={{width:stageSize.width, height:stageSize.height}}>
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 group-hover:opacity-100 opacity-0 transition-opacity duration-500"></div>
            <Stage ref={stageRef} width={stageSize.width} height={stageSize.height}>
                <Layer>
                <KonvaImage image={image} width={stageSize.width} height={stageSize.height}></KonvaImage>
                {
                    textElements.map(text => (
                        <DragableText key={text.id} textProps={text} onSelect={() => onSelectText(text.id)}/>
                    ))
                }
                </Layer>
            </Stage>
        </div>
    );
}