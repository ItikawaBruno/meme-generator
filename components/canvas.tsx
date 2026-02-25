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

export default function MemeCanvas({ image, stageSize, selectedId, textElements, onSelectText, stageRef }: MemeCanvasProps) {

    if (!image) {
        return null;
    }

    return (
        <div className="border border-white/10 rounded-lg overflow-hidden bg-[#212121] relative group shadow-sm" style={{ width: stageSize.width, height: stageSize.height }}>
            <Stage ref={stageRef} width={stageSize.width} height={stageSize.height}>
                <Layer>
                    <KonvaImage image={image} width={stageSize.width} height={stageSize.height}></KonvaImage>
                    {
                        textElements.map(text => (
                            <DragableText key={text.id} textProps={text} onSelect={() => onSelectText(text.id)} />
                        ))
                    }
                </Layer>
            </Stage>
        </div>
    );
}