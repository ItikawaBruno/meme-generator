'use client'
import MemeCanvas from "@/components/canvas";
import ExportControls from "@/components/export-controls";
import TextControls from "@/components/text-controls";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import UploadControls from "@/components/upload-controls";
import { useMemeGenerator } from "@/hooks/useMemeGenerator";


export default function Hello(){

  const { image, handleImageUpload, stageSize, addText, selectedId, textElements, updateText, setSelectedId, deleteText, resetCanvas, stageRef, exportImage } = useMemeGenerator();
  console.log(image)

  return(
    <div className="min-h-screen bg-black p-6">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 opacity-20"></div>
      <div className="absolute pointer-events-none inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-block">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-30"></div>
              <span className="relative z-10 bg-emerald-500/10 text-emerald-500 text-sm font-medium px-4 py-2 rounded-full inline-flex items-center gap-x-2 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                AI-Powered Meme Creation
              </span>
            </div>
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold text-white mb-4 tracking-tight">
            Meme <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Studio AI</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Transform your ideas into memes with the precision of artificial intelligence
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <div className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg text-gray-300 text-sm font-medium border border-white/10 hover:border-white/20 transition-colors">
              <span className="mr-2">✨</span> Advanced AI Tools
            </div>
            <div className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg text-gray-300 text-sm font-medium border border-white/10 hover:border-white/20 transition-colors">
              <span className="mr-2">🎨</span> Intelligent Layout
            </div>
            <div className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg text-gray-300 text-sm font-medium border border-white/10 hover:border-white/20 transition-colors">
              <span className="mr-2">🚀</span> One-Click Export
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="relative group">
              <div className="absolute -inset-1 pointer-events-none bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-10 transition duration-1000"></div>
              <UploadControls onImageUpload={handleImageUpload} resetCanvas={resetCanvas}/>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 pointer-events-none bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-10 transition duration-1000"></div>
              <TextControls addText={addText} selectedId={selectedId} textElements={textElements} updateText={updateText} hasImage={!!image} deleteText={deleteText}/>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 pointer-events-none bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
              <ExportControls hasImage={!!image} exportImage={exportImage}/>
            </div>
          </div>
          <div className="lg:col-span-2">
            <Card className="border border-white/10 shadow-2xl bg-white/5 backdrop-blur-sm">
              <CardHeader className="border-b border-white/10">
                <CardTitle className="flex items-center gap-3 text-gray-200">
                  <span className="flex space-x-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse delay-150"></span>
                    <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse delay-300"></span>
                  </span>
                  Canvas Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center p-8">
                <MemeCanvas 
                  image={image} 
                  stageSize={stageSize} 
                  selectedId={selectedId} 
                  textElements={textElements} 
                  onSelectText={(id) => setSelectedId(id)}
                  stageRef={stageRef}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}