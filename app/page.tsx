'use client'
import MemeCanvas from "@/components/canvas";
import ExportControls from "@/components/export-controls";
import TextControls from "@/components/text-controls";
import UploadControls from "@/components/upload-controls";
import { useMemeGenerator } from "@/hooks/useMemeGenerator";

export default function Hello() {
  const {
    image,
    handleImageUpload,
    stageSize,
    addText,
    selectedId,
    textElements,
    updateText,
    setSelectedId,
    deleteText,
    resetCanvas,
    stageRef,
    exportImage,
  } = useMemeGenerator();

  return (
    <div className="min-h-screen bg-[#212121] text-zinc-200 font-sans">

      {/* Header discreto */}
      <header className="px-6 py-4 bg-[#212121] border-b border-white/10">
        <h1 className="text-sm font-semibold tracking-wide text-zinc-300">
          Meme Studio
        </h1>
      </header>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-64px)]">

        {/* Sidebar */}
        <aside className="w-full lg:w-[300px] border-r border-white/10 bg-[#171717] flex flex-col">

          <div className="p-6 space-y-8">

            <section>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
                Image
              </h2>
              <UploadControls
                onImageUpload={handleImageUpload}
                resetCanvas={resetCanvas}
              />
            </section>

            <section>
              <h2 className="text-xs uppercase tracking-wide text-zinc-500 mb-4">
                Text
              </h2>
              <TextControls
                addText={addText}
                selectedId={selectedId}
                textElements={textElements}
                updateText={updateText}
                hasImage={!!image}
                deleteText={deleteText}
              />
            </section>

          </div>

          <div className="p-6 mt-auto">
            <ExportControls
              hasImage={!!image}
              exportImage={exportImage}
            />
          </div>

        </aside>

        {/* Canvas area */}
        <main className="flex-1 flex items-center justify-center p-10 bg-[#212121]">

          <div className="w-full max-w-3xl flex justify-center">

            {!image ? (
              <div className="border border-white/10 border-dashed rounded-lg w-full aspect-video flex items-center justify-center bg-[#212121]">
                <p className="text-zinc-500 text-sm">
                  Select an image to begin
                </p>
              </div>
            ) : (
              <MemeCanvas
                image={image}
                stageSize={stageSize}
                selectedId={selectedId}
                textElements={textElements}
                onSelectText={(id) => setSelectedId(id)}
                stageRef={stageRef}
              />
            )}

          </div>
        </main>
      </div>
    </div>
  );
}