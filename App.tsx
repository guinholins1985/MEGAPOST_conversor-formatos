import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { FormatSelector } from './components/FormatSelector';
import { ConversionResult } from './components/ConversionResult';
import { Spinner } from './components/Spinner';
import { generateConversionInfo } from './services/geminiService';
import { ConversionResultData } from './types';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [conversionResult, setConversionResult] = useState<ConversionResultData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    setConversionResult(null);
    setError(null);
  }, []);

  const handleFormatChange = useCallback((format: string) => {
    setTargetFormat(format);
    setConversionResult(null);
    setError(null);
  }, []);

  const handleConvert = async () => {
    if (!imageFile || !targetFormat) {
      setError('Por favor, selecione uma imagem e um formato de destino.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setConversionResult(null);

    try {
      const result = await generateConversionInfo(imageFile.name, targetFormat);
      setConversionResult(result);
    } catch (err) {
      console.error(err);
      setError('Falha ao obter informações de conversão da IA. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const getFileExtension = (filename: string) => {
    return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            Conversor de Imagem IA
          </h1>
          <p className="mt-2 text-slate-400">
            Converta suas imagens e aprenda sobre diferentes formatos com o Gemini.
          </p>
        </header>

        <main className="bg-slate-800 rounded-xl shadow-2xl p-6 space-y-6">
          <ImageUploader onImageSelect={handleImageSelect} />

          {imageFile && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-4 space-y-4 sm:space-y-0">
                <div className="flex-grow">
                  <FormatSelector
                    selectedFormat={targetFormat}
                    onFormatChange={handleFormatChange}
                    currentFormat={getFileExtension(imageFile.name)}
                  />
                </div>
                <button
                  onClick={handleConvert}
                  disabled={!imageFile || !targetFormat || isLoading}
                  className="w-full sm:w-auto px-6 py-3 font-semibold text-white bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {isLoading ? <Spinner /> : 'Converter'}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
              <p>{error}</p>
            </div>
          )}

          {conversionResult && imageFile && !isLoading && (
            <ConversionResult result={conversionResult} originalFile={imageFile} />
          )}
        </main>
        
        <footer className="text-center mt-8 text-slate-500 text-sm">
            <p>Desenvolvido com Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;