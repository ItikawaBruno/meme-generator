import { TextElement } from "@/types/meme";
import { Text } from "react-konva";

interface DragableTextProps{
    textProps: TextElement;
    // isSelected: boolean;
    onSelect: () => void;
    // onChange: (newAttrs: Partial<TextElement>) => void
}


export default function DragableText({ textProps, onSelect}:DragableTextProps){
    return(
        <Text draggable {...textProps} onClick={onSelect}/>
    )
}